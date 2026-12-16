import Head from "next/head";
import Image from "next/image";
import { BookFeature } from "@/modules/playbook/BookFeature";
import { BooksSurface } from "@/modules/books/BooksSurface";
import { BooksContainer, BooksSpark } from "@/modules/books/shared";
import { booksPageCopy } from "@/content/books";

export default function Books() {
  return <BooksSurface>
    <Head><title>Books | Anastasia Guletsky Kelly</title></Head>
    <section className="books-hero" aria-labelledby="books-title">
      <BooksContainer className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{booksPageCopy.eyebrow}</p><h1 id="books-title">{booksPageCopy.headline}</h1>
          <p>{booksPageCopy.intro}</p>
        </div>
        <div className="hero-collage" role="group" aria-label="Children's books and SCBWI membership">
          <div className="plate" aria-hidden="true" />
          <Image className="hero-portrait" src="/assets/books/child-choosing-book.webp" alt="A child's hand reaching for a picture book on a colorful bookshelf" width={1024} height={1024} sizes="(max-width: 600px) 166px, (max-width: 900px) 23vw, 247px" priority />
          <Image className="hero-city hero-logo" src="/assets/books/scbwi-member.webp" alt="Society of Children's Book Writers and Illustrators member" width={707} height={370} sizes="(max-width: 600px) 157px, (max-width: 900px) 22vw, 225px" priority />
          <BooksSpark />
        </div>
      </BooksContainer>
    </section>
    <BookFeature />
    <section className="more-books" aria-labelledby="more-title">
      <BooksContainer className="more-layout">
        <div className="more-heading">
          <h2 id="more-title">{booksPageCopy.moreTitle}</h2>

        </div>
        <div>
          <ul className="future-stories">{booksPageCopy.futureStories.map(story => <li key={story}><BooksSpark /><span>{story}</span></li>)}</ul>
          <p className="stay-tuned">{booksPageCopy.moreIntro}</p>

        </div>
      </BooksContainer>
    </section>
  </BooksSurface>;
}
