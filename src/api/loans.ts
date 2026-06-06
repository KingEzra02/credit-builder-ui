import api from './axios';

export const applyForLoan = async () => {
    const res = await api.post('/loans/apply');
    return res.data;
};


export const getMyApplications = async () => {
    const res = await api.get('/loans/my-applications');
    return res.data;
};
