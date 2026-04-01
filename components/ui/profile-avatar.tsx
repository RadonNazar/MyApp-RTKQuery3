import { Text, View } from 'react-native';

type ProfileAvatarProps = {
  firstName?: string;
  lastName?: string;
  size?: number;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
};

function getInitials(firstName?: string, lastName?: string) {
  const joined = `${firstName ?? ''} ${lastName ?? ''}`.trim();

  if (!joined) {
    return 'U';
  }

  return joined
    .split(/\s+/)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfileAvatar({
  firstName,
  lastName,
  size = 92,
  backgroundColor,
  textColor,
  borderColor,
}: ProfileAvatarProps) {
  const initials = getInitials(firstName, lastName);

  return (
    <View
      className="items-center justify-center border-2"
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor,
        borderColor,
      }}>
      <Text
        className="font-bold"
        style={{
          color: textColor,
          fontSize: Math.max(24, Math.round(size / 2.8)),
        }}>
        {initials}
      </Text>
    </View>
  );
}
