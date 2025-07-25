// plugins/sanity.js
import sanityClient from '@sanity/client'

export default sanityClient({
    projectId: 'kmof6iu8',
    dataset: 'production',      // or whatever dataset you're using
  apiVersion: '2023-07-25',     // use current date or Sanity recommended
  useCdn: true,
})
