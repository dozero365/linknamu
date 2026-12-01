import { LinkCard } from '@/components/LinkCard';
import { ProfileHeader } from '@/components/ProfileHeader';
import { ThemeToggle } from '@/components/ThemeToggle';
import { getProfile } from '@/lib/profile';

export default function HomePage() {
  const profile = getProfile();

  return (
    <main className="mx-auto max-w-xl px-4 pb-8 pt-12">
      <div className="mb-2 flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      {profile.links.length > 0 ? (
        <ul className="grid gap-3">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-leaf-600/80 dark:text-leaf-400/80">아직 등록된 링크가 없어요.</p>
      )}
      <footer className="mt-10 text-center text-[13px] text-[#5c6f62] dark:text-[#9db3a3]">🌳 링크나무</footer>
    </main>
  );
}
