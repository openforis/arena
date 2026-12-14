import type { ArenaTaxon } from '@openforis/arena-core'

import * as A from '@core/arena'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as Taxon from '@core/survey/taxon'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'
import { Button, ButtonIconDelete, ButtonIconEditOrView } from '@webapp/components/buttons'
import { ItemImageThumbnail } from '@webapp/components/survey/ItemImages'
import { HighlightedText } from '../HighlightedText'

type TaxaTableRowProps = {
  extraPropsDefsArray: any[]
  item: ArenaTaxon & { published?: boolean }
  onDelete: (params: { taxon: ArenaTaxon }) => void
  onEdit: (params: { taxon: ArenaTaxon; index: number }) => void
  onMove: (params: { taxon: ArenaTaxon; index: number }) => void
  readOnly: boolean
  // filter text: the matching parts are highlighted and the taxa cannot be moved up/down
  search?: string
  taxaCount: number
  vernacularLanguageCodes: any[]
}

const TaxaTableRow = (props: TaxaTableRowProps) => {
  const {
    extraPropsDefsArray,
    item: taxon,
    onDelete,
    onEdit,
    onMove,
    readOnly,
    search,
    taxaCount,
    vernacularLanguageCodes,
  } = props

  const extraPropKeys = extraPropsDefsArray.map(ExtraPropDef.getName)
  // position in the whole taxonomy (also when the taxa are filtered)
  const index = Taxon.getIndex(taxon) - 1
  const searching = Boolean(search?.trim())
  const predefined = Taxon.isUnkOrUnlTaxon(taxon)
  const images = Taxon.getImages(taxon)

  return (
    <>
      <div>{index + 1}</div>
      <div>
        <HighlightedText highlight={search} text={Taxon.getCode(taxon)} />
      </div>
      <div>
        <HighlightedText highlight={search} text={Taxon.getFamily(taxon)} />
      </div>
      <div>
        <HighlightedText highlight={search} text={Taxon.getGenus(taxon)} />
      </div>
      <div className="taxonomy__taxon-scientific-name">
        {images.length > 0 && <ItemImageThumbnail image={images[0]} size={20} />}
        {/* a single flex item: the highlighted parts are not spaced by the gap */}
        <span>
          <HighlightedText highlight={search} text={Taxon.getScientificName(taxon)} />
        </span>
      </div>
      {vernacularLanguageCodes.map((lang) => {
        const vernacularNames = Taxon.getVernacularNamesByLang(lang)(taxon)
        return (
          <div key={`${Taxon.getUuid(taxon)}_vernacular_name_${lang}`}>
            <HighlightedText
              highlight={search}
              text={A.pipe(
                A.map(TaxonVernacularName.getName),
                A.join(TaxonVernacularName.NAMES_SEPARATOR)
              )(vernacularNames)}
            />
          </div>
        )
      })}
      {extraPropKeys.map((extraPropKey) => (
        <div key={`extra_prop_${extraPropKey}`}>{Taxon.getExtraProp(extraPropKey)(taxon)}</div>
      ))}
      <div className="taxonomy__taxon-actions">
        <ButtonIconEditOrView canEdit={!readOnly && !predefined} onClick={() => onEdit({ taxon, index })} />
        {!readOnly && (
          <>
            {!searching && (
              <>
                <Button
                  disabled={index === 0}
                  iconName="arrowUp"
                  iconSize={14}
                  onClick={() => onMove({ taxon, index: index - 1 })}
                  showLabel={false}
                  size="small"
                  title="common.moveUp"
                  variant="text"
                />
                <Button
                  disabled={index >= taxaCount - 1}
                  iconName="arrowDown"
                  iconSize={14}
                  onClick={() => onMove({ taxon, index: index + 1 })}
                  showLabel={false}
                  size="small"
                  title="common.moveDown"
                  variant="text"
                />
              </>
            )}
            {!predefined && !taxon.published && <ButtonIconDelete onClick={() => onDelete({ taxon })} />}
          </>
        )}
      </div>
    </>
  )
}

export default TaxaTableRow
