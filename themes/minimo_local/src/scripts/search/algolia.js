import { liteClient } from 'algoliasearch/lite'

import {
  appendResults,
  getUrlSearchParam,
  setSearchingIndicator
} from './helpers'

const { appId, indexName, searchApiKey } = window.algolia

const client = liteClient(appId, searchApiKey)

const indexNameWithPrefix = `${indexName}${window.location.pathname.replace('/search/', '')}`

const doSearch = async (term, resultsBlock) => {
  setSearchingIndicator(resultsBlock)

  if (!term) {
    appendResults([], resultsBlock)
    return
  }

  try {
    const { results } = await client.search({
      requests: [
        {
          indexName: indexNameWithPrefix,
          query: term,
          hitsPerPage: 10,
          attributesToRetrieve: ['title', 'href']
        }
      ]
    })
    appendResults(results[0]?.hits || [], resultsBlock)
  } catch (err) {
    console.error(err)
  }
}

const searchForm = document.getElementById('search-form')
const searchInputBox = document.getElementById('search-term')
const resultsBlock = document.getElementById('search-results')

let term = getUrlSearchParam('q')
searchInputBox.value = term
searchInputBox.focus()
doSearch(term, resultsBlock)

searchForm.addEventListener('submit', e => {
  e.preventDefault()

  doSearch(searchInputBox.value, resultsBlock)
})
