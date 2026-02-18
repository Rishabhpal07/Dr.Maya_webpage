import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    slug: "blog-post-one",
    title: "Blog Post One",
    date: "3/11/19",
    image: "/workplace2.png",
  },
  {
    slug: "blog-post-two",
    title: "Blog Post Two",
    date: "3/11/19",
    image: "/beach.png",
  },
  {
    slug: "blog-post-three",
    title: "Blog Post Three",
    date: "3/11/19",
    image: "/room.png",
  },
  {
    slug: "blog-post-four",
    title: "Blog Post Four",
    date: "3/11/19",
    image: "/coast.png",
  },
];

export default function BlogGrid() {
  return (
    <section className="bg-[#e5e0da] min-h-screen px-6 md:px-16 pb-24">
      <div data-aos="fade-up" className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {posts.map((post) => (
          <div key={post.slug}>
            {/* Image */}
            <div className="w-full mt-12 h-[260px] md:h-[360px] lg:h-[420px] overflow-hidden mb-4">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Meta */}
            <p className="text-sm text-[#2f4a2f] mb-1">{post.date}</p>

            <h3 className="text-xl md:text-2xl font-semibold text-[#2f4a2f] mb-2">
              {post.title}
            </h3>

            <Link
              href={`/blog/${post.slug}`}
              className="text-sm underline text-[#2f4a2f]"
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
