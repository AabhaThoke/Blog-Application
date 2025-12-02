import fs from "fs"
import matter from "gray-matter"
import { notFound } from "next/navigation"

import rehypeDocument from 'rehype-document'
import rehypeFormat from 'rehype-format'
import rehypeStringify from 'rehype-stringify'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import rehypePrettyCode from "rehype-pretty-code";
import { transformerCopyButton } from '@rehype-pretty/transformers'
export default async function Page({ params }) {

    
    const filepath = `content/${params.slug}.md`
    if (!fs.existsSync(filepath)) {
        notFound()
        return

    }

    const fileContent = fs.readFileSync(filepath, "utf-8")
    const { content, data } = matter(fileContent)
    const processor = unified()
        .use(remarkParse)
        .use(remarkRehype)
        .use(rehypeDocument, { title: '👋🌍' })
        .use(rehypeFormat)
        .use(rehypeStringify)
        .use(rehypePrettyCode, {
            theme: "github-dark",
            transformers: [
                transformerCopyButton({
                    visibility: 'always',
                    feedbackDuration: 3_000,
                }),
            ],
        })

    const htmlContent = (await processor.process(content)).toString()



    return (
        <div className="max-w-5xl mx-auto flex flex-col p-4 shadow-md rounded-lg">
            <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
            <p className="mb-2 prose dark: prose-invert border-l-4 border-green-500 pl-4 italic ">
                &quot;{data.description}&quot;
            </p>
            <div className="flex gap-2 mb-4">

                <p className="text-black text-sm italic">By {data.author}</p>
                <p className="text-black text-sm italic">{data.date}</p>
            </div>
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} className="prose dark: prose-invert"></div>

        </div>
    );
}