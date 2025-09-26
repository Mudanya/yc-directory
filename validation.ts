import z from 'zod'
export const formSchema = z.object({
    title: z.string().min(3).max(100),
    description: z.string().min(20).max(500),
    category: z.string().min(3).max(20),
    link: z.url()
    // .refine(async (url) => {
    //     try {
    //         debugger
    //         const controller = new AbortController();
    //         const timeoutId = setTimeout(() => controller.abort(), 5000);
    //         const res = await fetch(url, { method: 'HEAD', mode: 'no-cors' })
    //         console.log('res',res)
    //         if(res.status===404) return false;
    //         const contentType = res.headers.get('content-type')
    //         console.log('content-type', contentType)

    //         clearTimeout(timeoutId);
    //         return contentType?.startsWith('image/')
    //     } catch (err) {
    //         console.log(err)
    //         return false
    //     }
    // })
    ,
    pitch: z.string().min(10)

})