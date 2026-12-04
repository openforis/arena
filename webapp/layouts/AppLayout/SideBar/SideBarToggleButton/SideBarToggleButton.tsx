import { AppIcon } from '@webapp/components/AppIcon'
import { IconButton, TooltipBase } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

type Props = {
  expanded: boolean
  onClick: () => void
}

/**
 * Expands / collapses the sidebar: same position in both states, Material "menu open" / "menu" icons.
 */
export const SideBarToggleButton = (props: Props) => {
  const { expanded, onClick } = props
  const i18n = useI18n()
  const label = i18n.t(expanded ? 'sidebar.collapse' : 'sidebar.expand')

  return (
    <TooltipBase title={label} placement="right">
      <IconButton
        aria-expanded={expanded}
        aria-label={label}
        className="sidebar__toggle-btn"
        data-testid={TestId.sidebar.toggleBtn}
        onClick={onClick}
      >
        <AppIcon name={expanded ? 'menuOpen' : 'menu'} size={20} />
      </IconButton>
    </TooltipBase>
  )
}
