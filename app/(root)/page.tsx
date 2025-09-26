import SearchForm from "../../components/SearchForm";
import StartupCard, { StartupCardType } from "@/components/StartupCard";
import { STARTUP__QUERY } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/live";
import { auth } from "@/auth";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const query = (await searchParams)?.query;
  const params = {search:query || null}
  const {data:posts} =  await sanityFetch({query:STARTUP__QUERY, params});

  const session =  await auth();
  console.log(session?.id);
  

  console.log(posts);
  return (
    <>
      <section className="pink_container pattern">
        <h1 className="heading">
          Pitch your startup, <br />
          Connect with entrepreneurs
        </h1>
        <p className="sub-heading !max-w-3xl">
          Submit Ideas,Vote on Pitches and Get Noticed in Virtual Competions
        </p>
        <SearchForm query={query} />
      </section>

      <section className="section_container">
        <p className="text-30-semibold">
          {query ? `Results for "${query}"` : "All Startups"}
        </p>

        <ul className="card_grid mt-7">
            {posts ? (posts as StartupCardType[]).map((post:StartupCardType, index) => (<StartupCard key={post._id} post={post} />)) : 
            <p className="no-results">No startups found</p>}
        </ul>
      </section>
    </>
  );
}
