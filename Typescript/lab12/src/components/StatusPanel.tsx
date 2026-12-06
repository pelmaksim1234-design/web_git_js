import { usePlanStore } from '../features/plans/store'
import { t } from '../i18n'

type StatusPanelProps = {
  type: 'loading' | 'error' | 'empty'
  message?: string
  retry?: () => void
}

export function StatusPanel({ type, message, retry }: StatusPanelProps) {
  const language = usePlanStore((state) => state.language)
  const text = message ?? (
    type === 'loading'
      ? t(language, 'loading')
      : type === 'error'
        ? t(language, 'loadError')
        : t(language, 'empty')
  )
  return (
    <div className={`status status--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <span className="status__spinner" aria-hidden="true" />}
      <p>{text}</p>
      {retry && (
        <button className="button button--secondary" type="button" onClick={retry}>
          {t(language, 'retry')}
        </button>
      )}
    </div>
  )
}
