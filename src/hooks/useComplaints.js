import { useState, useEffect } from 'react';
import { complaintService } from '../services/complaintService';
import { useDispatch, useSelector } from 'react-redux';
import { setComplaintData } from '../redux/complaintSlice';
// import {setComplaintData} from "../redux/complaintSlice"

export const useComplaints = () => {
  const dispatch = useDispatch();
  const { complaintData } = useSelector(state => state.complaint);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const data = await complaintService.getComplaints();
      dispatch(setComplaintData(data));
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createComplaint = async (data) => {
  const response = await complaintService.createComplaint(data);
  const newComplaint = response.complaint;

  dispatch(setComplaintData([newComplaint, ...complaintData]));
  return newComplaint;
};

const updateStatus = async (id, status) => {
  const response = await complaintService.updateComplaintStatus(id, { status });
  const updatedComplaint = response.complaint;

  dispatch(
    setComplaintData(
      complaintData.map(c => (c.id === id ? updatedComplaint : c))
    )
  );

  return updatedComplaint;
};

  return {
    complaintData,
    loading,
    error,
    fetchComplaints,
    createComplaint,
    updateStatus
  };
};
