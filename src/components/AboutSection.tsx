import Photo from "../assets/images/profile-photo-2.png?width=512&format=webp";

const AboutSectionHeading = ({ children }: { children: React.ReactNode }) => {
  return (
    <h2 className="text-xl font-fredoka-one text-green-500">{children}</h2>
  );
};

export default function AboutSection() {
  return (
    <div className="relative flex flex-col items-start md:flex-row-reverse gap-10 p-8 bg-stone-800 rounded-lg">
      <div className="shrink-0 md:sticky md:top-4">
        {/* Profile Photo */}
        <img
          src={Photo}
          alt="Sadiq Salau"
          className="h-80 p-2 border border-blue-300"
        />
      </div>
      <div className="flex flex-col gap-4 grow min-w-0">
        <h1 className="text-3xl font-fredoka-one text-green-500">About</h1>
        <p>
          I'm a self-taught software engineer with over 13 years of experience
          turning ideas into working web applications. I've spent much of that
          time learning how the web works, exploring standards and systems
          through resources like MDN, and figuring things out by building real
          products from scratch.
        </p>
        <p>
          I enjoy understanding how things work under the hood. I like thinking
          through the tricky bits before they become problems: edge cases,
          permissions, security, and all the little things that can go wrong. I
          care about clean architecture, solid backend validation, and
          interfaces that feel fast and natural to use.
        </p>

        <p>
          I'm a big believer in doing things properly. Not everything needs to
          be complicated, but the foundations should be solid.
        </p>

        {/* How I build */}
        <h2 className="text-xl font-fredoka-one text-green-500">How I build</h2>
        <p>
          I enjoy working across the entire stack, from database design and
          backend architecture to frontend interactions and server deployment.
          My usual toolkit includes React, TypeScript, Laravel, Node.js, Redis,
          and WebSockets, with Linux, Nginx, and Cloudflare keeping things
          running behind the scenes.
        </p>

        <p>
          AI has also become a big part of how I work. I use AI coding agents to
          speed up the repetitive stuff and explore ideas faster, but I'm still
          very hands-on with the important decisions. Architecture, code
          quality, security, and the overall direction of a project aren't
          things I like leaving to chance.
        </p>
        <p>
          Outside of my regular projects, I also tutor aspiring developers,
          teaching web fundamentals, CSS architecture, and how to write clean,
          maintainable code.
        </p>

        {/* Beyond the code */}
        <AboutSectionHeading>Beyond the code</AboutSectionHeading>
        <p>
          Most days, you'll probably find me somewhere between a terminal and a
          browser, working on Arch Linux and occasionally wondering why
          something that should be simple isn't.
        </p>

        <p>
          I have a bit of a thing for automation. If I find myself doing the
          same task over and over, I'll probably start thinking about how to
          automate it. That curiosity has led me to build quite a few little
          tools and utilities along the way, some just to scratch an itch,
          others that turned out to be genuinely useful.
        </p>

        <p>
          Away from the screen, I'm drawn to 19th-century poetry, quiet moments,
          and thoughtfully made tools. I appreciate things that are simple,
          purposeful, and built to last.
        </p>

        <p>
          And yes, I probably spend more time than I should tweaking things that
          most people wouldn't notice.
        </p>
      </div>
    </div>
  );
}
