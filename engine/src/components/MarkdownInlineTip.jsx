import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { createPortal } from 'react-dom'

function stringifyClass(className) {
  if (className == null) return ''
  if (Array.isArray(className)) return className.filter(Boolean).join(' ')
  return String(className)
}

function injectNoteTipHandlers(children, triggerProps, panelProps) {
  const mapChild = (child) => {
    if (!isValidElement(child)) return child
    const cn = stringifyClass(child.props.className)
    if (cn.includes('docs-inline-tip__trigger')) {
      return cloneElement(child, { ...triggerProps })
    }
    if (cn.includes('docs-inline-tip__panel--doc')) {
      return cloneElement(child, { ...panelProps })
    }
    if (child.props.children != null) {
      return cloneElement(child, {
        children: Children.map(Children.toArray(child.props.children), mapChild),
      })
    }
    return child
  }
  return Children.map(Children.toArray(children), mapChild)
}

function subscribeHoverNone(callback) {
  if (typeof window === 'undefined') return () => {}
  const mq = window.matchMedia('(hover: none)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getHoverNoneSnapshot() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
}

function getHoverNoneServerSnapshot() {
  return false
}

const COLUMN_PAD_PX = 14
const VIEW_EDGE_PX = 10
const TERM_GAP_PX = 10
const FLOAT_Z = 75
const SHOW_DELAY_MS = 150
const HIDE_DELAY_MS = 120

function isPdfOrExportLayout(el) {
  return Boolean(el?.closest?.('.docs-layout--mc-pdf') || el?.closest?.('.docs-pdf-export'))
}

function computeDocTooltipFloatStyle(rootEl) {
  if (typeof window === 'undefined' || !rootEl) return null
  if (isPdfOrExportLayout(rootEl)) return null

  const anchor =
    rootEl.querySelector('.docs-inline-tip__trigger') || rootEl.querySelector('.docs-inline-tip__term')
  if (!anchor) return null

  const column =
    rootEl.closest('.docs-article-body') ||
    rootEl.closest('.docs-content') ||
    rootEl.closest('main') ||
    document.body

  const col = column.getBoundingClientRect()
  const tr = anchor.getBoundingClientRect()

  let left = col.left + COLUMN_PAD_PX
  let width = col.width - 2 * COLUMN_PAD_PX
  const vw = window.innerWidth
  const vh = window.innerHeight

  width = Math.max(280, Math.min(width, vw - 2 * VIEW_EDGE_PX))
  if (left + width > vw - VIEW_EDGE_PX) {
    left = vw - VIEW_EDGE_PX - width
  }
  if (left < VIEW_EDGE_PX) {
    left = VIEW_EDGE_PX
    width = Math.min(width, vw - 2 * VIEW_EDGE_PX)
  }

  const gap = TERM_GAP_PX
  const spaceBelow = vh - tr.bottom - gap - VIEW_EDGE_PX
  const spaceAbove = tr.top - gap - VIEW_EDGE_PX
  const maxDefault = Math.min(440, Math.floor(vh * 0.48))

  let placeBelow = spaceBelow >= 120 || spaceBelow >= spaceAbove
  if (spaceBelow < 88 && spaceAbove > spaceBelow) placeBelow = false

  const capBelow = Math.min(maxDefault, Math.max(64, vh - (tr.bottom + gap) - VIEW_EDGE_PX))
  const anchorAboveY = tr.top - gap
  const capAbove = Math.min(maxDefault, Math.max(64, anchorAboveY - VIEW_EDGE_PX))

  let topPx
  let maxHeightPx
  let transform

  if (placeBelow) {
    topPx = tr.bottom + gap
    maxHeightPx = capBelow
    transform = 'none'
  } else {
    topPx = anchorAboveY
    maxHeightPx = capAbove
    transform = 'translateY(-100%)'
  }

  return {
    position: 'fixed',
    left: `${Math.round(left)}px`,
    top: `${Math.round(topPx)}px`,
    transform,
    width: `${Math.round(width)}px`,
    maxHeight: `${Math.round(maxHeightPx)}px`,
    zIndex: FLOAT_Z,
    boxSizing: 'border-box',
  }
}

/**
 * Глоссарий: пунктир на термине, hover/tap по тексту, без оверлея.
 * Пояснения (.docs-inline-tip--note): только иконка «i», оверлей, закрепление по клику на desktop.
 */
export default function MarkdownInlineTip({ className, children, tabIndex, ...rest }) {
  const rootRef = useRef(null)
  const hoveringRef = useRef(false)
  const showTimerRef = useRef(null)
  const hideTimerRef = useRef(null)

  const [showTip, setShowTip] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tapOpen, setTapOpen] = useState(false)
  const [floatStyle, setFloatStyle] = useState(null)
  const [layoutPdf, setLayoutPdf] = useState(false)

  const tapMode = useSyncExternalStore(
    subscribeHoverNone,
    getHoverNoneSnapshot,
    getHoverNoneServerSnapshot,
  )

  const baseCn = stringifyClass(className)
  const classList = baseCn.split(/\s+/).filter(Boolean)
  const isGlossary = classList.includes('docs-inline-tip--glossary')
  const isNote = classList.includes('docs-inline-tip--note')

  const clearShowTimer = useCallback(() => {
    if (showTimerRef.current != null) {
      window.clearTimeout(showTimerRef.current)
      showTimerRef.current = null
    }
  }, [])

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current != null) {
      window.clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
  }, [])

  const scheduleShowHover = useCallback(() => {
    if (tapMode || layoutPdf) return
    hoveringRef.current = true
    clearHideTimer()
    clearShowTimer()
    showTimerRef.current = window.setTimeout(() => {
      showTimerRef.current = null
      if (hoveringRef.current) setShowTip(true)
    }, SHOW_DELAY_MS)
  }, [tapMode, layoutPdf, clearHideTimer, clearShowTimer])

  const scheduleHideHover = useCallback(() => {
    if (tapMode || layoutPdf) return
    hoveringRef.current = false
    clearShowTimer()
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null
      if (!pinned && !focused) setShowTip(false)
    }, HIDE_DELAY_MS)
  }, [tapMode, layoutPdf, pinned, focused, clearShowTimer])

  const notePanelEnter = useCallback(() => {
    if (tapMode || layoutPdf) return
    hoveringRef.current = true
    clearHideTimer()
    clearShowTimer()
    setShowTip(true)
  }, [tapMode, layoutPdf, clearHideTimer, clearShowTimer])

  useLayoutEffect(() => {
    setLayoutPdf(isPdfOrExportLayout(rootRef.current))
  }, [children])

  const open =
    !layoutPdf &&
    (focused || (tapMode && tapOpen) || (!tapMode && (showTip || pinned)))

  const openClass = open ? 'docs-inline-tip--open' : ''

  const onGlossaryMouseEnter = useCallback(() => {
    scheduleShowHover()
  }, [scheduleShowHover])

  const onGlossaryMouseLeave = useCallback(() => {
    scheduleHideHover()
  }, [scheduleHideHover])

  const onGlossaryFocus = useCallback(() => {
    if (layoutPdf) return
    clearShowTimer()
    clearHideTimer()
    setFocused(true)
    setShowTip(true)
  }, [layoutPdf, clearShowTimer, clearHideTimer])

  const onGlossaryBlur = useCallback(
    (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setFocused(false)
        if (!pinned && !hoveringRef.current && !tapMode) {
          setShowTip(false)
        }
      }
    },
    [pinned, tapMode],
  )

  const onNoteTriggerFocus = useCallback(() => {
    if (layoutPdf) return
    clearShowTimer()
    clearHideTimer()
    setFocused(true)
    setShowTip(true)
  }, [layoutPdf, clearShowTimer, clearHideTimer])

  const onNoteTriggerBlur = useCallback(
    (e) => {
      const panel = rootRef.current?.querySelector('.docs-inline-tip__panel--doc')
      if (panel && e.relatedTarget && panel.contains(e.relatedTarget)) return
      setFocused(false)
      if (!hoveringRef.current && !pinned && !tapMode) {
        setShowTip(false)
      }
    },
    [pinned, tapMode],
  )

  const triggerHandlers = {
    onMouseEnter: scheduleShowHover,
    onMouseLeave: scheduleHideHover,
    onFocus: onNoteTriggerFocus,
    onBlur: onNoteTriggerBlur,
  }

  const panelHandlers = {
    onMouseEnter: notePanelEnter,
    onMouseLeave: scheduleHideHover,
  }

  const onRootPointerDown = useCallback(
    (e) => {
      if (!tapMode || layoutPdf) return
      const sel = isGlossary ? '.docs-inline-tip__term' : '.docs-inline-tip__trigger'
      const hit = e.target.closest?.(sel)
      if (!hit || !rootRef.current?.contains(hit)) return
      e.stopPropagation()
      setTapOpen((v) => !v)
    },
    [tapMode, layoutPdf, isGlossary],
  )

  const onClickCapture = useCallback(
    (e) => {
      if (isGlossary || tapMode || layoutPdf) return
      if (!isNote) return
      const trigger = e.target.closest?.('.docs-inline-tip__trigger')
      if (!trigger || !rootRef.current?.contains(trigger)) return
      e.stopPropagation()
      clearHideTimer()
      clearShowTimer()
      setPinned((p) => {
        const next = !p
        if (next) {
          setShowTip(true)
        } else if (!hoveringRef.current && !focused) {
          clearHideTimer()
          hideTimerRef.current = window.setTimeout(() => {
            hideTimerRef.current = null
            setShowTip(false)
          }, HIDE_DELAY_MS)
        }
        return next
      })
    },
    [isGlossary, isNote, tapMode, layoutPdf, focused, clearHideTimer, clearShowTimer],
  )

  useLayoutEffect(() => {
    if (!open) return
    const root = rootRef.current
    if (!root) return
    let cancelled = false
    const run = () => {
      if (cancelled) return
      const next = computeDocTooltipFloatStyle(root)
      setFloatStyle(next)
    }
    const id = requestAnimationFrame(run)
    window.addEventListener('resize', run)
    window.addEventListener('scroll', run, true)
    return () => {
      cancelled = true
      cancelAnimationFrame(id)
      window.removeEventListener('resize', run)
      window.removeEventListener('scroll', run, true)
    }
  }, [open, children])

  useEffect(() => {
    if (open) return
    const id = requestAnimationFrame(() => setFloatStyle(null))
    return () => cancelAnimationFrame(id)
  }, [open])

  useEffect(() => {
    if (!tapOpen || !tapMode || layoutPdf) return
    const close = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setTapOpen(false)
      }
    }
    document.addEventListener('pointerdown', close, true)
    return () => document.removeEventListener('pointerdown', close, true)
  }, [tapOpen, tapMode, layoutPdf])

  useEffect(() => {
    if (!isNote || !pinned || tapMode || layoutPdf) return
    const close = (e) => {
      if (rootRef.current?.contains(e.target)) return
      setPinned(false)
      if (!hoveringRef.current && !focused) setShowTip(false)
    }
    document.addEventListener('pointerdown', close, true)
    return () => document.removeEventListener('pointerdown', close, true)
  }, [isNote, pinned, tapMode, layoutPdf, focused])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (!rootRef.current?.contains(document.activeElement)) return
      setTapOpen(false)
      setPinned(false)
      setShowTip(false)
      setFocused(false)
      rootRef.current?.blur()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const ti =
    tabIndex !== undefined && tabIndex !== null ? tabIndex : isNote ? -1 : 0

  const panelFloatStyle = open && floatStyle ? floatStyle : null
  const placeAbove =
    panelFloatStyle &&
    typeof panelFloatStyle.transform === 'string' &&
    panelFloatStyle.transform.includes('-100%')

  /* react-markdown отдаёт статичное дерево; клонируем только для навешивания событий на кнопку/панель */
  /* eslint-disable-next-line react-hooks/refs -- ложное срабатывание: triggerHandlers/panelHandlers не ref */
  const withNoteHandlers = isNote ? injectNoteTipHandlers(children, triggerHandlers, panelHandlers) : children

  const renderedChildren = Children.map(Children.toArray(withNoteHandlers), (child) => {
    if (!isValidElement(child)) return child
    const cn = stringifyClass(child.props.className)
    if (cn.includes('docs-inline-tip__panel--doc')) {
      const placeClass = panelFloatStyle
        ? placeAbove
          ? 'docs-inline-tip__panel--above'
          : 'docs-inline-tip__panel--below'
        : ''
      const nextClass = [child.props.className, panelFloatStyle ? 'docs-inline-tip__panel--float' : '', placeClass]
        .filter(Boolean)
        .join(' ')
      return cloneElement(child, {
        className: nextClass,
        style: panelFloatStyle ? { ...child.props.style, ...panelFloatStyle } : child.props.style,
      })
    }
    return child
  })

  const overlay =
    typeof document !== 'undefined' &&
    open &&
    !layoutPdf &&
    !isGlossary &&
    createPortal(
      <div
        className={
          tapMode
            ? 'docs-doc-tooltip-overlay docs-doc-tooltip-overlay--blocking'
            : 'docs-doc-tooltip-overlay'
        }
        aria-hidden
        {...(tapMode
          ? {
              onPointerDown: (e) => {
                e.preventDefault()
                setTapOpen(false)
                setPinned(false)
                setShowTip(false)
              },
            }
          : {})}
      />,
      document.body,
    )

  const rootMouse = !isNote
    ? {
        onMouseEnter: onGlossaryMouseEnter,
        onMouseLeave: onGlossaryMouseLeave,
        onFocus: onGlossaryFocus,
        onBlur: onGlossaryBlur,
      }
    : {}

  return (
    <>
      {overlay}
      <span
        ref={rootRef}
        className={[baseCn, openClass].filter(Boolean).join(' ')}
        tabIndex={ti}
        onPointerDown={onRootPointerDown}
        {...rootMouse}
        onClickCapture={onClickCapture}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setTapOpen(false)
            setPinned(false)
            setShowTip(false)
            setFocused(false)
            e.currentTarget.blur()
          }
        }}
        {...rest}
      >
        {renderedChildren}
      </span>
    </>
  )
}
