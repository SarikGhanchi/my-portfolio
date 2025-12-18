// import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
// import { db } from './config';

// // Submit contact form
// export const submitContactForm = async (formData) => {
//   try {
//     const docRef = await addDoc(collection(db, 'contacts'), {
//       name: formData.name,
//       email: formData.email,
//       subject: formData.subject,
//       message: formData.message,
//       timestamp: serverTimestamp(),
//       status: 'unread'
//     });
//     return { success: true, id: docRef.id };
//   } catch (error) {
//     console.error('Error adding document: ', error);
//     return { success: false, error: error.message };
//   }
// };


import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

// Submit contact form
export const submitContactForm = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      timestamp: serverTimestamp(),
      status: 'unread'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding document: ', error);
    return { success: false, error: error.message };
  }
};
