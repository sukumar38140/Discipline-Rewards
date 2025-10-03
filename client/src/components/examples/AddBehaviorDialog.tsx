import { AddBehaviorDialog } from '../AddBehaviorDialog';

export default function AddBehaviorDialogExample() {
  return (
    <AddBehaviorDialog 
      onAdd={(behavior) => console.log('Behavior added:', behavior)}
    />
  );
}
