import React from 'react';

// نوع داده برای هر کاربر
interface User {
  user: number;
  avatar: string;
  name: string;
  username?: string;
  bio?: string;
  gender?: string; // 'MALE' | 'FEMALE' | 'NONE'
  age?: number;
  likes?: number;
}

// کامپوننت کارت خالی (هر بار فقط یک آیتم را می‌گیرد)
const ProfileCard: React.FC<{ user: User }> = ({ user }) => {
  const getGenderInfo = (gender?: string) => {
    if (!gender || gender === 'NONE') return null;
    return gender === 'MALE' 
      ? { icon: '👨', label: 'مرد' } 
      : { icon: '👩', label: 'زن' };
  };

  const genderInfo = getGenderInfo(user.gender);

  return (
    <div className="w-64 bg-white rounded-2xl shadow-lg overflow-hidden p-5 transition-transform hover:scale-105 duration-200 border border-gray-100">
      <div className="flex flex-col items-center">
        {/* آواتار */}
        <img
          className="h-20 w-20 rounded-full object-cover border-4 border-indigo-300"
          src={user.avatar}
          alt={user.name}
        />

        {/* نام و شماره */}
        <h3 className="mt-3 text-lg font-bold text-gray-800">{user.name}</h3>
        <p className="text-xs text-gray-400">#{user.user}</p>

        {/* نام کاربری و بیو (اگر خالی بود نمایش نمی‌دهد) */}
        {user.username && <p className="text-gray-500 text-sm mt-1">@{user.username}</p>}
        {user.bio && <p className="text-gray-600 text-center text-xs mt-1 line-clamp-2">{user.bio}</p>}

        {/* اطلاعات پایینی (سن، جنسیت، لایک) */}
        <div className="mt-3 flex flex-wrap justify-center gap-3 text-gray-600 text-sm">
          {user.age !== undefined && (
            <span>🎂 {user.age} سال</span>
          )}
          {genderInfo && (
            <span>{genderInfo.icon} {genderInfo.label}</span>
          )}
          {user.likes !== undefined && (
            <span>❤️ {user.likes}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;