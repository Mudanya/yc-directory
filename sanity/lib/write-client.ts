import 'server-only'
import { createClient } from 'next-sanity'
import { token } from '../env'
import { apiVersion, dataset, projectId } from '../env'

export const writeClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false, // Set to false if statically generating pages, using ISR or tag-based revalidation
    token
})

if (!writeClient.config().token) {
    throw new Error('Missing write token for Sanity client. Please set the SANITY_WRITE_TOKEN environment variable.')
}