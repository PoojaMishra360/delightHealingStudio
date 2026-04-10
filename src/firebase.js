import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyB5xqm0xRMHd-ACfSCN2pRahy0UPUDiNXY',
  authDomain: 'delighthealingapp.firebaseapp.com',
  projectId: 'delighthealingapp',
  storageBucket: 'delighthealingapp.firebasestorage.app',
  messagingSenderId: '983718656143',
  appId: '1:983718656143:web:18cf02de8e33a0bc1a58fa',
  measurementId: 'G-SP6129LGXZ',
};

const app = initializeApp(firebaseConfig);

isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export const auth = getAuth(app);
export default app;
