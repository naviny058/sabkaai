import { ArrowRight, BrainCircuit, Menu } from 'lucide-react';
import { useState, type PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/template/ai-saas/ai-saas-dashboard.webp';
import onlyfans from '../assets/company/onlyfans.webp';
import google from '../assets/company/google.webp';
import meta from '../assets/company/meta.webp';
import netflix from '../assets/company/netflix.webp';

export default function Home() {
  return (
    <div className="py-6">
      <Header />
      <Hero />
      <Trusted />
      <Feature />
      <Testimonial />
      <WaitingList />
      <Footer />
    </div>
  );
}

export function Container({ children }: PropsWithChildren) {
  return <div className="mx-auto max-w-5xl px-5 md:px-0">{children}</div>;
}
export function Header() {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <header className="fixed top-0 left-1/2 z-50 my-5 flex w-full max-w-5xl -translate-x-1/2 items-center justify-between gap-4 rounded-4xl bg-gray-200 px-4 py-4">
      <div className="relative flex items-center justify-between gap-6 text-xs">
        <div className="flex items-center gap-2">
          {' '}
          <span>
            <BrainCircuit />
          </span>{' '}
          <span className="text-lg font-semibold">sabkaAi</span>
        </div>
        <nav className="hidden space-x-6 text-left font-medium text-gray-500 md:block">
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Pricing
          </Link>
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Blog
          </Link>
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Contact
          </Link>
        </nav>
      </div>
      <div onClick={() => setShowMenu((prev) => !prev)} className="md:hidden">
        <Menu />
      </div>

      {showMenu && (
        <nav className="absolute top-20 right-8 flex w-32 flex-col gap-4 bg-gray-100 px-4 py-4 text-right font-medium text-gray-500 md:hidden">
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Pricing
          </Link>
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Blog
          </Link>
          <Link className="rounded-md px-2 py-1 hover:bg-gray-200" to={''}>
            Contact
          </Link>
        </nav>
      )}
      <div className="hidden items-center justify-center gap-4 md:flex">
        <button className="text-xs text-black">Login</button>
        <button className="rounded-full bg-gray-950 px-4 py-2 text-xs font-medium text-gray-50">
          Sign up
        </button>
      </div>
    </header>
  );
}
export function Hero() {
  return (
    <section className="my-10 mt-28">
      <Container>
        <div className="text-center">
          <span className="mx-auto inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-950">
            we have 10000+ daily active user
          </span>
        </div>
        <h1 className="mx-auto max-w-3xl py-4 text-center text-3xl font-bold md:text-6xl">
          Build, Automate & Scale Your Business with AI
        </h1>
        <p className="mx-auto max-w-xl py-5 text-center text-sm text-gray-600 md:text-base">
          Create content, automate repetitive work, manage customer
          conversations, and streamline your business from one intelligent
          platform.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="cursor-pointer rounded-full bg-gray-950 px-3 py-2 text-xs font-semibold text-gray-50">
            Get Started
          </button>
          <button className="flex cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold hover:bg-gray-200">
            Contact us <ArrowRight className="size-4" />{' '}
          </button>
        </div>
        <div className="mt-20 max-w-full rounded-3xl bg-gray-200 mask-b-from-20% mask-b-to-100% p-4">
          <img src={heroImg} alt="hero image" className="rounded-2xl" />
        </div>
      </Container>
    </section>
  );
}
export function Trusted() {
  return (
    <section className="my-32 md:my-45">
      <Container>
        <h2 className="py-4 text-center text-2xl font-semibold md:text-4xl">
          Trusted by Modern Businesses Worldwide{' '}
        </h2>
        <p className="mx-auto max-w-xl text-center text-sm text-gray-500 md:text-base">
          Thousands of startups, agencies, and enterprises rely on our platform
          to save time, reduce costs, and increase productivity every day.
        </p>
        <div className="mt-10 grid grid-cols-2 items-center gap-4 md:mt-20 md:grid-cols-4">
          <img className="w-25" src={meta} alt="company logo" />
          <img className="w-25" src={google} alt="company logo" />
          <img className="w-25" src={netflix} alt="company logo" />
          <img className="w-25" src={onlyfans} alt="company logo" />
        </div>
      </Container>
    </section>
  );
}
export function Feature() {
  return (
    <section className="md:my-40">
      <Container>
        <h2 className="py-4 text-center text-2xl font-semibold md:text-4xl">
          Create High-Quality Content in Seconds{' '}
        </h2>
        <p className="mx-auto max-w-xl text-center text-sm text-gray-500 md:text-base">
          Generate blog posts, social media captions, marketing emails, product
          descriptions, and professional documents using advanced AI.
        </p>
      </Container>
    </section>
  );
}
export function Testimonial() {
  return (
    <section className="my-40">
      <Container>
        <h2 className="py-4 text-center text-2xl font-semibold md:text-4xl">
          The AI platform people keep coming back to{' '}
        </h2>
        <p className="mx-auto max-w-xl text-center text-sm text-gray-500 md:text-base">
          Thousands of businesses trust our tools to create, automate, and
          support their customers—all from one place..
        </p>
        <Marq />
      </Container>
    </section>
  );
}
export function Marq() {
  const reviews = [
    {
      name: 'Sarah Johnson',
      position: 'Product Manager',
      review:
        'This platform has completely transformed the way our team collaborates. The interface is intuitive, fast, and reliable.',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Michael Chen',
      position: 'Software Engineer',
      review:
        'Excellent experience from start to finish. The performance is outstanding, and customer support is always responsive.',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Emily Davis',
      position: 'Marketing Specialist',
      review:
        "We've seen a significant boost in productivity since adopting this solution. Highly recommended for growing businesses.",
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      name: 'James Wilson',
      position: 'UI/UX Designer',
      review:
        'The attention to detail and user experience is exceptional. It makes my daily workflow much more enjoyable.',
      avatar: 'https://randomuser.me/api/portraits/men/15.jpg',
    },
    {
      name: 'Olivia Martinez',
      position: 'Business Consultant',
      review:
        'A fantastic product with features that genuinely solve real-world problems. Worth every penny.',
      avatar: 'https://randomuser.me/api/portraits/women/29.jpg',
    },
    {
      name: 'Daniel Brown',
      position: 'Startup Founder',
      review:
        "The setup was quick, and the results exceeded our expectations. It's become an essential part of our business.",
      avatar: 'https://randomuser.me/api/portraits/men/51.jpg',
    },
  ];
  return (
    <div className="my-10">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {reviews.map((r) => (
          <div className="mx-auto flex max-w-2xl flex-col gap-4 rounded-md bg-gray-50 p-4">
            <div className="flex items-center">
              <div className="size-10">
                <img
                  className="size-8 rounded-full"
                  src={r.avatar}
                  alt={r.name}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold">{r.name}</span>
                <span className="text-sm text-gray-500">{r.position}</span>
              </div>
            </div>
            <div className="text-sm md:text-base">{r.review}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function WaitingList() {
  return (
    <div className="overflow-hidden rounded-md px-6 sm:mx-0 sm:rounded-2xl md:px-8">
      <div className="space-y-4 rounded-xl bg-[radial-gradient(circle,_#182840_0%,_#182848_100%)] py-24">
        <h4 className="text-center text-2xl font-bold text-gray-50 md:text-4xl">
          Ready to Sign up and Join the waiting List
        </h4>
        <p className="mx-auto w-80 text-center text-sm text-gray-200 md:w-md md:text-base">
          Get instant access to our state of the dummy project and join the
          waitlist.
        </p>
        <div className="flex items-center justify-center">
          <button className="rounded-full bg-black px-5 py-2 text-xs text-white">
            Join wailist
          </button>
        </div>
      </div>
    </div>
  );
}
export function Footer() {
  return (
    <Container>
      <footer className="grid gap-4 py-20 md:grid-cols-7">
        <div className="grid md:col-span-4">
          <div> sabkaAi </div>
          <div className="text-sm text-gray-400">
            Copyright © {new Date().getFullYear()} sabka labs
          </div>
          <div className="text-sm text-gray-400">All rights reserve</div>
        </div>
        <div className="flex flex-col gap-1 text-sm text-gray-400 *:hover:text-gray-950">
          <Link to={''}>Pricing</Link>
          <Link to={''}>Blog</Link>
          <Link to={''}>Contact</Link>
        </div>
        <div className="flex flex-col gap-1 text-sm text-gray-400 *:hover:text-gray-950">
          <Link to={''}>Privacy Policy</Link>
          <Link to={''}>Terms of Service</Link>
          <Link to={''}>Refund Policy</Link>
        </div>
        <div className="flex flex-col gap-1 text-sm text-gray-400 *:hover:text-gray-950">
          <Link to={''}>Twitter</Link>
          <Link to={''}>LinkedIn</Link>
          <Link to={''}>GitHub</Link>
        </div>
      </footer>
      <div className="mask-b-to-90% py-16 text-center text-6xl font-bold text-gray-400 selection:text-blue-400 md:text-9xl">
        SABKA AI
      </div>
    </Container>
  );
}
