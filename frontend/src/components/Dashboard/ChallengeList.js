import React, { useRef, useState } from 'react';
import api from '../../api'; // Re-import api
// import { saveChallenge, getChallenges } from '../../utils/localStorage'; // Removed localStorage imports
import './ChallengeList.css';

const ChallengeList = ({ challenges = [], onUploaded, onStatusChange, onDeleteChallenge }) => {
  const [uploadingId, setUploadingId] = useState(null);
  // const fileInputRef = useRef(null); // Removed: unused

  const handleUpload = async (challengeId, file) => {
    const formData = new FormData();
    formData.append('image', file);
    try {
      setUploadingId(challengeId);
      const res = await api.post(`/challenges/${challengeId}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Assuming res.data is the updated challenge object from backend
      onUploaded?.(res.data); // Pass updated challenge data from backend
    } catch (e) {
      console.error("Error uploading proof:", e);
    } finally {
      setUploadingId(null);
    }
  };

  const handleComplete = async (challenge) => {
    try {
      const res = await api.put(`/challenges/${challenge._id}`, { status: 'completed', completedAt: new Date().toISOString() });
      onStatusChange?.(res.data); // Pass updated challenge data from backend
    } catch (e) {
      console.error("Error marking challenge complete:", e);
    }
  };

  const handleDelete = async (challengeId) => {
    if (window.confirm('Are you sure you want to delete this challenge?')) {
      await onDeleteChallenge(challengeId);
    }
  };

  return (
    <div className="challenge-list">
      <div className="header">
        
      </div>
      <ul>
        {challenges.map((c) => (
          <li key={c._id} className="challenge-item">
            <div className="meta">
              <div className="title">{c.title}</div>
              <div className="desc">{c.description || ''}</div>
            </div>
            <div className="actions">
              {c.proofImage ? (
                <a href={c.proofImage} target="_blank" rel="noreferrer" className="proof-link">View Proof</a>
              ) : (
                <label className="upload-btn">
                  {uploadingId === c._id ? 'Uploading...' : 'Upload Proof'}
                  <input type="file" accept="image/*" hidden onChange={(e) => e.target.files[0] && handleUpload(c._id, e.target.files[0])} />
                </label>
              )}
              {c.status !== 'completed' && (
                <button className="complete-btn" onClick={() => handleComplete(c)}>Mark Complete</button>
              )}
              <button className="delete-btn" onClick={() => handleDelete(c._id)}>X</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChallengeList;
