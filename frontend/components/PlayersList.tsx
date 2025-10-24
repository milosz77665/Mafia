import { FC } from 'react';
import { FlatList, View, StyleSheet, StyleProp, TextStyle, ViewStyle } from 'react-native';
import PlayerCard from './PlayerCard';
import CheckIcon from '@/assets/icons/CheckIcon';
import HostIcon from '@/assets/icons/HostIcon';
import CrossIcon from '@/assets/icons/CrossIcon';
import { IUser } from '@/interfaces/IUser';
import { ILobby } from '@/interfaces/ILobby';
import { isUserObject } from '@/utils/typeGuards';
import { colors } from '@/constants/colors';
import Checkbox from './Checkbox';

const style = StyleSheet.create({
  playersListContainer: {
    width: '100%',
  },

  currentUserContainer: {
    paddingHorizontal: 19,
    height: 60,
  },

  otherPlayersListContainer: {
    flex: 1,
  },

  otherPlayersList: {
    paddingHorizontal: 20,
  },

  playerCardContainer: {
    flexDirection: 'row',
  },

  playerCard: {
    borderBottomWidth: 3,
  },
});

interface PlayersListProps {
  lobby: ILobby;
  currentUser: IUser;
  isGameStarted: boolean;
  onPlayerChosen?: (id: string) => void;
  chosenPlayerId?: string;
  playersListContainerStyle?: StyleProp<ViewStyle>;
  nicknameTextStyle?: StyleProp<TextStyle>;
  color?: string;
}

const PlayersList: FC<PlayersListProps> = ({
  lobby,
  currentUser,
  isGameStarted,
  onPlayerChosen,
  chosenPlayerId,
  playersListContainerStyle,
  nicknameTextStyle,
  color = colors.black,
}) => {
  return (
    <View style={[style.playersListContainer, playersListContainerStyle]}>
      <View style={style.currentUserContainer}>
        {currentUser && (
          <PlayerCard
            avatarUrl={currentUser.avatarUrl}
            rightElement={
              !isGameStarted &&
              (currentUser.isHost ? <HostIcon /> : currentUser.isReady ? <CheckIcon /> : <CrossIcon />)
            }
            nickname={currentUser.nickname}
            playerCardStyle={style.playerCard}
            nicknameTextStyle={nicknameTextStyle}
            color={color}
          />
        )}
      </View>

      <View style={style.otherPlayersListContainer}>
        {lobby && (
          <FlatList
            data={lobby.players.filter(
              (player): player is IUser => isUserObject(player) && player._id !== currentUser._id
            )}
            keyExtractor={(item) => item._id}
            contentContainerStyle={style.otherPlayersList}
            renderItem={({ item }) => (
              <PlayerCard
                leftElement={
                  isGameStarted &&
                  onPlayerChosen && (
                    <Checkbox
                      isChecked={item._id === chosenPlayerId}
                      checkboxId={item._id}
                      onCheckboxChange={onPlayerChosen}
                      color={color}
                    />
                  )
                }
                avatarUrl={item.avatarUrl}
                rightElement={
                  !isGameStarted && (item.isHost ? <HostIcon /> : item.isReady ? <CheckIcon /> : <CrossIcon />)
                }
                nickname={item.nickname}
                color={color}
              />
            )}
          />
        )}
      </View>
    </View>
  );
};

export default PlayersList;
