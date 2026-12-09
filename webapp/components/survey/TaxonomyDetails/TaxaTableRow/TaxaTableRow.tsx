import type { ArenaTaxon } from '@openforis/arena-core'

import * as A from '@core/arena'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as Taxon from '@core/survey/taxon'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'
import { Button, ButtonIconDelete, ButtonIconEditOrView } from '@webapp/components/buttons'
import { ItemImageThumbnail } from '@webapp/components/survey/ItemImages'

type TaxaTableRowProps = {
  extraPropsDefsArray: any[]
  idx: number
  item: ArenaTaxon & { published?: boolean }
  offset: number
  onDelete: (params: { taxon: ArenaTaxon }) => void
  onEdit: (params: { taxon: ArenaTaxon; index: number }) => void
  onMove: (params: { taxon: ArenaTaxon; index: number }) => void
  readOnly: boolean
  taxaCount: number
  vernacularLanguageCodes: any[]
}

const TaxaTableRow = (props: TaxaTableRowProps) => {
  const {
    extraPropsDefsArray,
    idx,
    offset,
    item: taxon,
    onDelete,
    onEdit,
    onMove,
    readOnly,
    taxaCount,
    vernacularLanguageCodes,
  } = props

  const extraPropKeys = extraPropsDefsArray.map(ExtraPropDef.getName)
  const index = idx + offset
  const predefined = Taxon.isUnkOrUnlTaxon(taxon)
  const images = Taxon.getImages(taxon)

  return (
    <>
      <div>{index + 1}</div>
      <div>{Taxon.getCode(taxon)}</div>
      <div>{Taxon.getFamily(taxon)}</div>
      <div>{Taxon.getGenus(taxon)}</div>
      <div className="taxonomy__taxon-scientific-name">
        {images.length > 0 && <ItemImageThumbnail image={images[0]} size={20} />}
        {Taxon.getScientificName(taxon)}
      </div>
      {vernacularLanguageCodes.map((lang) => {
        const vernacularNames = Taxon.getVernacularNamesByLang(lang)(taxon)
        return (
          <div key={`${Taxon.getUuid(taxon)}_vernacular_name_${lang}`}>
            {A.pipe(A.map(TaxonVernacularName.getName), A.join(TaxonVernacularName.NAMES_SEPARATOR))(vernacularNames)}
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
            {!predefined && !taxon.published && <ButtonIconDelete onClick={() => onDelete({ taxon })} />}
          </>
        )}
      </div>
    </>
  )
}

export default TaxaTableRow
