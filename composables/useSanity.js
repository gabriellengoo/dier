import { createClient } from '@sanity/client'

export function useSanity() {
  return createClient({
    projectId: 'kmof6iu8',
    dataset: 'production',
    apiVersion: '2023-01-01',
    useCdn: true,
  })
}
