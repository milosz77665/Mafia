import { FC, useState } from 'react';
import { Image, Text, StyleSheet, View, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { colors } from '@/constants/colors';
import AvatarIcon from '@/assets/icons/AvatarIcon';

const style = StyleSheet.create({
  playerCard: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    marginTop: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.disabledGrey,
  },

  avatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  playerInfoContainer: {
    flex: 1,
    marginTop: 10,
    marginLeft: 10,
  },

  nicknameText: {
    fontSize: 14,
  },

  elementContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  icon: {
    width: 24,
    height: 24,
  },
});

interface PlayerCardProps {
  nickname: string;
  avatarUrl?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  playerCardStyle?: StyleProp<ViewStyle>;
  nicknameTextStyle?: StyleProp<TextStyle>;
  color?: string;
}

const PlayerCard: FC<PlayerCardProps> = ({
  nickname,
  avatarUrl,
  leftElement,
  rightElement,
  playerCardStyle,
  nicknameTextStyle,
  color = colors.black,
}) => {
  const [imageError, setImageError] = useState<boolean>(false);

  return (
    <View style={[style.playerCard, playerCardStyle]}>
      {leftElement && <View style={style.elementContainer}>{leftElement}</View>}

      <View style={style.avatarContainer}>
        {avatarUrl && !imageError ? (
          <Image
            source={{ uri: `${process.env.EXPO_PUBLIC_API_URL}${avatarUrl}` }}
            style={style.avatar}
            onError={() => setImageError(true)}
          />
        ) : (
          <AvatarIcon color={color} />
        )}
      </View>

      <View style={style.playerInfoContainer}>
        <Text style={[style.nicknameText, { color }, nicknameTextStyle]}>{nickname}</Text>
      </View>

      {rightElement && <View style={style.elementContainer}>{rightElement}</View>}
    </View>
  );
};

export default PlayerCard;
