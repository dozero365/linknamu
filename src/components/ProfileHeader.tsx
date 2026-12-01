import Image from 'next/image';

interface ProfileHeaderProps {
  name: string;
  bio: string;
  avatar: string;
}

export function ProfileHeader({ name, bio, avatar }: ProfileHeaderProps) {
  return (
    <header className="mb-8 text-center">
      <Image
        src={avatar}
        alt={`${name} 프로필 사진`}
        width={96}
        height={96}
        priority
        // SVG·외부 이미지를 별도 설정 없이 쓰기 위해 최적화를 끕니다 (96px 이미지라 영향이 작음)
        unoptimized
        className="mx-auto h-24 w-24 rounded-full border-[3px] border-white object-cover shadow-md dark:border-bark-800 dark:shadow-none"
      />
      <h1 className="mb-1 mt-4 text-[22px] font-bold">{name}</h1>
      {bio && <p className="break-keep text-[#5c6f62] dark:text-[#9db3a3]">{bio}</p>}
    </header>
  );
}
