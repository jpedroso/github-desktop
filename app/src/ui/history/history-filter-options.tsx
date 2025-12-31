import * as React from 'react'
import {
  Popover,
  PopoverAnchorPosition,
  PopoverDecoration,
} from '../lib/popover'
import { Octicon } from '../octicons'
import * as octicons from '../octicons/octicons.generated'
import { Checkbox, CheckboxValue } from '../lib/checkbox'
import { Button } from '../lib/button'
import classNames from 'classnames'

interface IHistoryFilterOptionsProps {
  /** Whether to show only first parent commits */
  readonly showFirstParentOnly: boolean

  /** Callback when the first parent only setting changes */
  readonly onShowFirstParentOnlyChanged: (value: boolean) => void

  /**
   * Whether the filter button is disabled.
   * When disabled (e.g., in Compare mode), the button shows a visual
   * disabled state and the popover cannot be opened.
   */
  readonly disabled?: boolean
}

interface IHistoryFilterOptionsState {
  /** Whether the filter options popover is open */
  readonly isFilterOptionsOpen: boolean
}

/**
 * Component to render filter options for the history list.
 *
 * Allows users to filter commits to show only first parent commits
 * (equivalent to `git log --first-parent`).
 */
export class HistoryFilterOptions extends React.Component<
  IHistoryFilterOptionsProps,
  IHistoryFilterOptionsState
> {
  private filterOptionsButtonRef: HTMLButtonElement | null = null

  public constructor(props: IHistoryFilterOptionsProps) {
    super(props)

    this.state = {
      isFilterOptionsOpen: false,
    }
  }

  private closeFilterOptions = () => {
    this.setState({ isFilterOptionsOpen: false })
  }

  private onShowFirstParentOnlyChanged = () => {
    this.props.onShowFirstParentOnlyChanged(!this.props.showFirstParentOnly)
    this.closeFilterOptions()
  }

  private onFilterOptionsButtonRef = (buttonRef: HTMLButtonElement | null) => {
    this.filterOptionsButtonRef = buttonRef
  }

  // Opens the filter options popover, or closes it if it's already open.
  private toggleFilterOptionsOpen = () => {
    if (this.props.disabled) {
      return
    }
    this.setState(prevState => ({
      isFilterOptionsOpen: !prevState.isFilterOptionsOpen,
    }))
  }

  private renderFilterOptions() {
    return (
      <Popover
        className="history-filter-popover"
        ariaLabelledby="history-filter-options-header"
        anchor={this.filterOptionsButtonRef}
        anchorPosition={PopoverAnchorPosition.BottomLeft}
        decoration={PopoverDecoration.Balloon}
        onMousedownOutside={this.closeFilterOptions}
        onClickOutside={this.closeFilterOptions}
      >
        <div className="filter-popover-header">
          <h3 id="history-filter-options-header">Filter Options</h3>
          <button
            className="close"
            onClick={this.closeFilterOptions}
            aria-label="Close"
          >
            <Octicon symbol={octicons.x} />
          </button>
        </div>
        <div className="filter-options">
          <Checkbox
            value={
              this.props.showFirstParentOnly
                ? CheckboxValue.On
                : CheckboxValue.Off
            }
            onChange={this.onShowFirstParentOnlyChanged}
            label="Show first parent only"
            ariaDescribedBy="first-parent-description"
          />
          <span id="first-parent-description" className="sr-only">
            When enabled, shows only the first parent of merge commits, hiding
            commits from merged branches. Equivalent to git log --first-parent.
          </span>
        </div>
      </Popover>
    )
  }

  public render() {
    const { showFirstParentOnly, disabled } = this.props
    const hasActiveFilters = showFirstParentOnly

    let buttonTextLabel = 'Filter Options'
    if (disabled) {
      buttonTextLabel = 'Filter Options (only available in History mode)'
    } else if (hasActiveFilters) {
      buttonTextLabel = 'Filter Options (1 applied)'
    }

    return (
      <>
        <Button
          className={classNames('history-filter-button', {
            active: hasActiveFilters,
          })}
          onClick={this.toggleFilterOptionsOpen}
          ariaExpanded={this.state.isFilterOptionsOpen}
          ariaHaspopup="dialog"
          disabled={disabled}
          onButtonRef={this.onFilterOptionsButtonRef}
          tooltip={buttonTextLabel}
          ariaLabel={buttonTextLabel}
        >
          <span>
            <Octicon symbol={octicons.filter} />
          </span>
          {hasActiveFilters ? (
            <span className="active-badge">
              <div className="badge-bg">
                <div className="badge"></div>
              </div>
            </span>
          ) : null}
          <Octicon symbol={octicons.triangleDown} />
        </Button>
        {this.state.isFilterOptionsOpen && this.renderFilterOptions()}
      </>
    )
  }
}
