import { useState } from 'react';
import { api } from '../../services/api';
import { AlertTriangle, Send } from 'lucide-react';

const SOSModal = ({ isOpen, onClose, regions, onSuccess }) => {
  const [regionId, setRegionId] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!regionId || !message) return;

    setSending(true);
    try {
      await api.sendSOS({ region_id: regionId, message });
      alert("SOS Signal Sent! Relief Teams Notified.");
      if (onSuccess) onSuccess();
      onClose();
      setMessage('');
      setRegionId('');
    } catch (error) {
      console.error("SOS Failed", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[2000] flex items-center justify-center p-4">
      <div className="bg-gray-900 border-2 border-red-600 rounded-2xl w-full max-w-md p-6 shadow-[0_0_50px_rgba(220,38,38,0.5)] animate-bounce-in">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-600 p-3 rounded-full animate-pulse">
            <AlertTriangle className="text-white w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Field SOS Beacon</h2>
            <p className="text-red-400 text-sm">Emergency Reporting Channel</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1 uppercase font-bold">Location</label>
            <select 
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg p-3 focus:border-red-500 focus:outline-none"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
              required
            >
              <option value="">Select Affected Region</option>
              {regions.map(r => (
                <option key={r.id} value={r.id}>{r.name} ({r.type})</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm mb-1 uppercase font-bold">Situation Report</label>
            <textarea
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg p-3 h-32 focus:border-red-500 focus:outline-none"
              placeholder="e.g., Flood waters rising, Medicine ran out..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 py-3 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={sending}
              className="flex-1 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-900/50"
            >
              {sending ? 'Transmitting...' : <><Send size={18} /> SEND SOS</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SOSModal;
