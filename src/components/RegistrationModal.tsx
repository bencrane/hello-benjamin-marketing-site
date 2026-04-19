import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import './RegistrationModal.css';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

import { Grid } from './Layout/Grid';

export const RegistrationModal = ({ isOpen, onClose }: RegistrationModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="modal-content"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>
            
            <div className="modal-header">
              <h3 className="modal-title">Reserve your spot</h3>
              <p className="modal-desc">Dates and confirmed guests are announced directly to registered attendees first.</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); onClose(); }}>
              <Grid cols={2} gap="md">
                <div className="form-group">
                  <label className="form-label" htmlFor="first-name">First Name</label>
                  <input type="text" id="first-name" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="last-name">Last Name</label>
                  <input type="text" id="last-name" className="form-input" required />
                </div>
              </Grid>
              
              <div className="form-group">
                <label className="form-label" htmlFor="email">Work Email</label>
                <input type="email" id="email" className="form-input" required />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="practice-name">Practice / Business Name</label>
                <input type="text" id="practice-name" className="form-input" required />
              </div>

              <div className="modal-footer">
                <button type="submit" className="btn btn-primary modal-submit">Reserve spot</button>
                <p className="modal-note">Your information is strictly confidential. We do not share attendee lists with guests.</p>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
