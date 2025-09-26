'use server'

import { auth } from "@/auth"
import { parseserverActionResponse } from "./lib/utils"
import slugify from 'slugify'
import { author } from "./sanity/schemaTypes/author"
import { writeClient } from "./sanity/lib/write-client"
export const createPitch = async (state: any, formData: FormData, pitch: string) => {
    const session = await auth()
    if (!session)
        return parseserverActionResponse({
            error: 'Not Signed In',
            status: 'ERROR'
        })
    const { title, link:image, description, category } = Object.fromEntries(
        Array.from(formData).filter(([key]) => key !== 'pitch'))
    const slug = slugify(title as string, { lower: true, strict: true })
    try {
        const startup = {
            title,
            image,
            category,
            description,
            slug: {
                _type: 'slug',
                current: slug
            },
            author: { _type: 'reference', _ref: session?.id },
            pitch
        }
        const res = await writeClient.create({ _type: "startup", ...startup })
        return parseserverActionResponse({ ...res, error: '', status: 'SUCCESS' })
    }
    catch (error) {
        return parseserverActionResponse({ error: JSON.stringify(error), status: 'ERROR' })
    }
}