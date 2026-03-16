import {useForm, type SubmitHandler} from "react-hook-form";
import type { Trainee } from './../../../types/TraineeTypes';

export default function Form({onAdd, showList} : {onAdd:(data:Trainee) => void, showList: ()=>void}) {


  const {register, handleSubmit, formState:{errors}} = useForm<Trainee>();

  const onSubmit: SubmitHandler<Trainee> = (value) => {
    console.log(value);
    onAdd(value)
    showList()
  }

  return (
    <>
      <form className="w-full max-w-lg"
      onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              className="block uppercase tracking-wide text-gray-500 text-xs font-bold mb-2"
              htmlFor="grid-first-name"
            >
              First Name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 rounded-xl py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              id="grid-first-name"
              type="text"
              placeholder="Jane"
              {...register("firstName", { 
                required: {
                  value:true,
                  message: "This field is required"
                } , minLength:{
                  value: 2,
                  message: "Must be at least 2 letter"
                }
                })}
            />
            {errors.firstName && <p className="text-red-500 text-xs italic">{errors.firstName.message}</p>}
          </div>
          <div className="w-full md:w-1/2 px-3">
            <label
              className="block uppercase tracking-wide text-gray-500 text-xs font-bold mb-2"
              htmlFor="grid-last-name"
            >
              Last Name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded-xl py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-last-name"
              type="text"
              placeholder="Doe"
              {...register("lastName", {minLength: 5})}
            />
            {errors.lastName && <p className="text-red-500 text-xs italic">Min length 5</p>}
          </div>
        </div>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              className="block uppercase tracking-wide text-gray-500 text-xs font-bold mb-2"
              htmlFor="grid-first-name"
            >
              Age
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 rounded-xl py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              id="grid-first-name"
              type="number"
              placeholder="18"
              {...register("age", {min:18})}
            />
            {errors.age  && <p className="text-red-500 text-xs italic">min age is 18</p> }
          </div>
          <div className="w-full md:w-1/2 px-3">
            <label
              className="block uppercase tracking-wide text-gray-500 text-xs font-bold mb-2"
              htmlFor="grid-age"
            >
              User Name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded-xl py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-user-name"
              type="text"
              placeholder="DoeMe"
              {...register("userName", {
                required: "This field is required!",
                minLength: {
                  value: 5,
                  message: "Username mustbe at least 5 letter"
                },
                maxLength: {
                  value: 15,
                  message: "Username mustbe maximum 15 letter"
                },
                pattern:{
                  value: /^[a-zA-Z][a-zA-Z0-9_]{5,15}$/,
                  message: "Username must start with Letter, then Alphanumeric/Underscore"
                }
              })}
            />
        {errors.userName && <p className="text-red-500 text-xs italic">{errors.userName.message}</p>}
          </div>
        </div>
        <button
          className="bg-blue-600 text-white font-medium py-3 px-6 rounded-xl hover:bg-blue-500 active:bg-blue-200 active:text-blue-700"
          type="submit"
          // onClick={}
        >

          Submit
        </button>
      </form>
    </>
  );
}
