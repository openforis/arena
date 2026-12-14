import ai from './ai'
import aiAssistant from './aiAssistant'
import analysis from './analysis'
import categoriesTaxonomies from './categoriesTaxonomies'
import general from './general'
import map from './map'
import survey from './survey'
import users from './users'

// the "common" namespace, split by area
export default {
  ...general,
  ...survey,
  ...map,
  ...users,
  ...analysis,
  ...categoriesTaxonomies,
  ...ai,
  ...aiAssistant,
}
