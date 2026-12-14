import classNames from 'classnames'

import type { ArenaCategoryLevel } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import * as Validation from '@core/validation/validation'
import { Button, ButtonIconDelete, LoadingBar } from '@webapp/components'
import ErrorBadge from '@webapp/components/ErrorBadge'
import { FormItem, Input } from '@webapp/components/form/Input'
import { useI18n } from '@webapp/store/system'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'
import { State, useActions } from '../store'

import { ItemsList } from './ItemsList'

type LevelDetailsProps = {
  level: ArenaCategoryLevel
  single?: boolean
  state: Record<string, any>
  setState: (...args: any[]) => any
}

const LevelDetails = (props: LevelDetailsProps) => {
  const { level, single = false, state, setState } = props

  const readOnly = !useAuthCanEditSurvey()
  const i18n = useI18n()

  const Actions = useActions({ setState })

  const category = State.getCategory(state)
  const levelIndex = CategoryLevel.getIndex(level)
  const canBeDeleted = Category.isLevelDeleteAllowed(level)(category)
  const parentItem = State.getItemActive({ levelIndex: levelIndex - 1 })(state)
  const canShowItems = levelIndex === 0 || parentItem
  const itemsLoading = canShowItems && State.isItemsLoading({ levelIndex })(state)
  const items = canShowItems ? State.getItemsArray({ levelIndex })(state) : []
  const validation = Category.getLevelValidation(levelIndex)(category)

  const nameReadOnly = readOnly || Category.isReportingData(category)

  return (
    <div
      id={`category-level-${levelIndex}`}
      className={classNames('category__level', { single })}
      data-level-index={levelIndex}
      data-testid={TestId.categoryDetails.level(levelIndex)}
    >
      <ErrorBadge
        id={TestId.categoryDetails.levelErrorBadge(levelIndex)}
        validation={validation}
        showLabel={false}
        showIcon
      />
      {!single && (
        <>
          <div className="category__level-header">
            <h4 className="label">
              {i18n.t('categories:categoryEdit.level.title', { levelPosition: levelIndex + 1 })}
            </h4>
            {!readOnly && canBeDeleted && (
              <ButtonIconDelete
                onClick={() => Actions.deleteLevel({ category, level })}
                size="small"
                testId={TestId.categoryDetails.levelDeleteBtn(levelIndex)}
              />
            )}
          </div>

          <FormItem label="common.name">
            <Input
              autoFocus
              id={TestId.categoryDetails.levelName(levelIndex)}
              value={CategoryLevel.getName(level)}
              validation={Validation.getFieldValidation('name')(validation)}
              onChange={(value) =>
                Actions.updateLevelProp({ category, level, key: 'name', value: StringUtils.normalizeName(value) })
              }
              readOnly={nameReadOnly}
            />
          </FormItem>
        </>
      )}

      <div className="category__level-items-header">
        <h5 className="label">{i18n.t('common.item_other')}</h5>
        {!readOnly && canShowItems && (
          <Button
            id={`category-level-${levelIndex}-btn-item-add`}
            testId={TestId.categoryDetails.levelAddItemBtn(levelIndex)}
            className="btn-add-item"
            onClick={() => Actions.createItem({ category, level, parentItemUuid: CategoryItem.getUuid(parentItem) })}
            iconName="add"
            iconSize={14}
            label="common.add"
            primary
            size="small"
          />
        )}
      </div>

      {levelIndex > 0 && !canShowItems && (
        <div className="category__level-items-message">
          {i18n.t('categories:categoryEdit.level.selectItemFromPreviousLevel')}
        </div>
      )}

      {canShowItems &&
        (itemsLoading ? <LoadingBar /> : <ItemsList items={items} level={level} state={state} setState={setState} />)}
    </div>
  )
}

export default LevelDetails
