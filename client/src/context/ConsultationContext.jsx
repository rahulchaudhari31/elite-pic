import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import ConsultationModal from '../components/consultation/ConsultationModal.jsx';

const ConsultationContext = createContext(null);

export function ConsultationProvider({ children }) {
  const [state, setState] = useState({ open: false, service: '' });

  const openConsultation = useCallback((options = {}) => {
    setState({ open: true, service: options.service || '' });
  }, []);

  const closeConsultation = useCallback(() => {
    setState((current) => ({ ...current, open: false }));
  }, []);

  const value = useMemo(
    () => ({
      isOpen: state.open,
      openConsultation,
      closeConsultation,
    }),
    [state.open, openConsultation, closeConsultation]
  );

  return (
    <ConsultationContext.Provider value={value}>
      {children}
      <ConsultationModal
        open={state.open}
        defaultService={state.service}
        onClose={closeConsultation}
      />
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  return useContext(ConsultationContext);
}

export default ConsultationContext;
