import { useForm } from 'react-hook-form'
import { Input } from '../components/ui/input'
import { DevTool } from '@hookform/devtools'
import { Button } from '../components/ui/button'
import {yupResolver} from '@hookform/resolvers/yup'
import  * as yup from 'yup'

const schema = yup.object({
    name:yup.string().required('username is required'),
    email:yup.string().email('Enter a valid email').required('email is required'),
    channel:yup.string().required('channel is required')
})

const formData={
    name:'',
    email:'',
    channel:'',
}
const YupForm = () => {

    const form = useForm<typeof formData>({
        resolver: yupResolver(schema),
        mode:'all'
    })
    const {register,control,handleSubmit,formState} =form
    const {errors} = formState
    

    const onSubmit =()=>{
        console.log('form submitted')
    }

     
  return (
    <div className='flex flex-col py-20 items-center justify-center'>
        <h1 className='text-2xl font-bold'>Yup YouTube Form</h1>
    <form onSubmit={handleSubmit(onSubmit)} noValidate className='max-w-md'>
    <div className='flex flex-col gap-y-2'>
       <label className='text-sm font-medium text-gray-700 flex flex-col'  htmlFor='name'>
        Username
        <Input
          id='name'
          type='text'
          className='w-full'
          {
            ...register('name', 
                {
                    required:{
                    value:true,
                    message:'username is required'
                }
            }
            )
          }
        />
        <p className='text-red-500'>{errors.name?.message}</p>
               </label>

 <label className='text-sm font-medium text-gray-700 flex flex-col'  htmlFor='email'>
        Email
        <Input
            id='email'
          type='text'
          className='w-full'
          {
            ...register('email',
             {
             required:{
                value:true,
                message:'email is required'
             }
            })

          }
        />
        <p className='text-red-500'>{errors.email?.message}</p>
       </label>



<label className='text-sm font-medium text-gray-700 flex flex-col'  htmlFor='channel'>
        Channel
        <Input
        id='channel'
          type='text'
          className='w-full'
        {...register('channel',
            {
                required:{
                    value:true,
                    message:'Channel is required'
                }
            }
        )

        }
        />
        <p className='text-red-500'>{errors.channel?.message}</p>
       </label>
        <Button>
        Submit
    </Button>
    </div>
   
    </form>
    <DevTool control={control}/>
    </div>
  )
}

export default YupForm