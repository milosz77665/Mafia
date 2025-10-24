import CheckedCheckboxIcon from '@/assets/icons/CheckedCheckboxIcon';
import UncheckedCheckboxIcon from '@/assets/icons/UncheckedCheckboxIcon';
import { colors } from '@/constants/colors';
import { FC } from 'react';
import { Pressable } from 'react-native';

interface CheckboxProps {
  isChecked: boolean;
  checkboxId: string;
  onCheckboxChange: (checkboxId: string) => void;
  color: string;
}

const Checkbox: FC<CheckboxProps> = ({ isChecked, checkboxId, onCheckboxChange, color }) => {
  return (
    <Pressable
      onPress={() => {
        if (!isChecked) {
          onCheckboxChange(checkboxId);
        } else {
          onCheckboxChange('');
        }
      }}
    >
      {isChecked ? <CheckedCheckboxIcon color={color} /> : <UncheckedCheckboxIcon color={color} />}
    </Pressable>
  );
};

export default Checkbox;
