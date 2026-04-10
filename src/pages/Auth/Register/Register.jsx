import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';

const Register = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const { registerUser, updateUserProfile } = useAuth();

  const handleRegistration = (data) => {
    console.log('after register ', data.photo[0]);
    const profileImg = data.photo[0];
    registerUser(data.email, data.password)
      .then(result => {
        console.log(result.user)

        const formData = new FormData();
        formData.append('image', profileImg);
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`
        axios.post(image_API_URL, formData)
          .then(res => {
            console.log('after image uploade', res.data.data.url)

            const userProfile = {
              displayName: data.name,
              photoURL: res.data.data.url
            }
            updateUserProfile(userProfile)
              .then(() => {
                console.log('user profile update done')
              })
              .catch(error => console.log(error))

          })

      })
      .catch(error => {
        console.log(error)
      })
  }
  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <h3 className="text-3xl-text-center">Welcome to First Shift</h3>
      <p className='text-center'>Please Register</p>
      <form className="card-body" onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset">
          {/* //name */}
          <label className="label">Name</label>
          <input type="name" {...register('name',
            { required: true })} className="input" placeholder="name" />
          {errors.name?.type === 'required' && <p className='text-red-500'>Name is required</p>}

          {/* photo */}
          <label className="label">Photo</label>

          <input type="file" {...register('photo',
            { required: true })} className="file-input" placeholder="photo" />
          {/* {errors.name?.type === 'required' && <p className='text-red-500'>Name is required</p>} */}


          <label className="label">Email</label>
          <input type="email" {...register('email',
            { required: true })} className="input" placeholder="Email" />
          {errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>}

          <label className="label">Password</label>
          <input type="password" {...register('password',
            {
              required: true,
              minLength: 6,
              // pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/



            })} className="input" placeholder="Password" />
          {errors.password?.type === 'required' && <p className='text-red-500'>password is required</p>}
          {errors.password?.type === 'minLength' && <p className='text-red-500'>password must be required</p>}
          {/* {errors.password?.type === 'pattern' && <p className='text-red-500'> a upper case lowar case</p>} */}

          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
        <p className='text-center' >Already have account<Link className='text-blue-50 underline' to="/login"> Login</Link> </p>

      </form>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Register;