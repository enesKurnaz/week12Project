import { useEffect, useState } from 'react';

async function sha256(text) {
  const normalized = text.trim().toLowerCase();
  const data = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function GravatarAvatar({ email, name = 'User', size = 32 }) {
  const [src, setSrc] = useState(
    `https://gravatar.com/avatar/00000000000000000000000000000000?s=${size}&d=mp`
  );

  useEffect(() => {
    let active = true;
    if (!email || !window.crypto?.subtle) return undefined;

    sha256(email).then((hash) => {
      if (active) {
        setSrc(`https://gravatar.com/avatar/${hash}?s=${size * 2}&d=identicon`);
      }
    });

    return () => {
      active = false;
    };
  }, [email, size]);

  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className="rounded-full object-cover border border-[#ECECEC] shrink-0"
    />
  );
}