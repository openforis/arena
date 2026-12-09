import { type ItemImagesSettings, settingsPropKey as itemImagesSettingsPropKey } from '@core/survey/itemImage'
import * as Taxonomy from '@core/survey/taxonomy'
import * as TaxonomyManager from '@server/modules/taxonomy/manager/taxonomyManager'

import type { TaxonBuilder } from './taxonBuilder'

export class TaxonomyBuilder {
  name: string
  _extraProps: Record<string, any>
  _itemImagesSettings: ItemImagesSettings | null
  _descriptions: Record<string, any>
  taxonBuilders: TaxonBuilder[]
  _built: Record<string, any>

  constructor(name) {
    this.name = name
    this._extraProps = {}
    this._itemImagesSettings = null
    this._descriptions = {}
  }

  description(description, lang = 'en') {
    this._descriptions[lang] = description
    return this
  }

  itemImages(settings: ItemImagesSettings) {
    this._itemImagesSettings = settings
    return this
  }

  extraProps(extraPropsDefs) {
    this._extraProps = extraPropsDefs
    return this
  }

  taxa(...taxonBuilders) {
    this.taxonBuilders = taxonBuilders
    return this
  }

  build() {
    // Memoized: build() can be called multiple times (once to wire the in-memory survey,
    // once more from buildAndStore() to persist it) and must return the same taxonomy/uuid every time.
    if (this._built) return this._built

    const taxonomy = Taxonomy.newTaxonomy({
      [Taxonomy.keysProps.name]: this.name,
      [Taxonomy.keysProps.extraPropsDefs]: this._extraProps,
      [Taxonomy.keysProps.descriptions]: this._descriptions,
      ...(this._itemImagesSettings ? { [itemImagesSettingsPropKey]: this._itemImagesSettings } : {}),
    })

    const taxa = this.taxonBuilders.map((taxonBuilder) => taxonBuilder.build(taxonomy))

    this._built = {
      taxonomy,
      taxa,
    }
    return this._built
  }

  async buildAndStore(user, surveyId, t) {
    const { taxonomy, taxa } = this.build()

    await TaxonomyManager.insertTaxonomy({ user, surveyId, taxonomy, system: false }, t)
    await TaxonomyManager.insertTaxa({ user, surveyId, taxa, client: t })
  }
}
