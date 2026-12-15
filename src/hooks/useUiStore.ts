import { onOpenDateModal, onCloseDateModal } from "../store";
import { useAppDispatch, useAppSelector } from "./useAppStore";

export const useUiStore = () => {
  const dispatch = useAppDispatch();

  const { isDateModalOpen } = useAppSelector((state) => state.ui);

  const openDateModal = () => {
    dispatch(onOpenDateModal());
  };

  const closeDateModal = () => {
    dispatch(onCloseDateModal());
  };

  const toggleDateModal = () => {
    if (isDateModalOpen) {
      closeDateModal();
    } else {
      openDateModal();
    }
  };

  return {
    //* propiedades
    isDateModalOpen,

    //* métodos
    openDateModal,
    closeDateModal,
    toggleDateModal,
  };
};
