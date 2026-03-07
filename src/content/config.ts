// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content';

// 2. Import loader(s)
import { glob, file } from 'astro/loaders';

// 3. Import Zod
import { z } from 'astro/zod';

// 4. Define your collection(s)


const biography = defineCollection ({
    //type: 'content', //markdown file
    loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
    schema: z.object({
        name: z.string(),
        grade: z.string(),
        image: z.string().optional(),
        email: z.string().email(),
        linkedin: z.string().optional(),
        
    }),  
})

// 5. Export a single `collections` object to register your collection(s)
export const collections = { 
    biography,
 };