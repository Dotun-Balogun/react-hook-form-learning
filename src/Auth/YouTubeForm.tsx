import { useForm } from "react-hook-form"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { DevTool } from "@hookform/devtools"

type FormData = { 
    username: string;
    email: string;
    channel: string;
 
}
const YouTubeForm = () => {
const form = useForm<FormData>({
  defaultValues:{
    username:'Dotun',
    email:"dotun@gmail.com",
    channel:"codeLight"
  }
})
const {register, control, handleSubmit, formState} = form
const {errors} = formState

const onSubmit =(data:FormData)=>{
    console.log('formdata submitted',data)
}


  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <h1 className='text-2xl font-bold text-center'>YouTube channel Form</h1>
<div className='max-w-md border  p-4 rounded-lg  '>
    
  <form onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-4'>
    <Label className="flex flex-col items-start " htmlFor="username">
      <span className='font-medium'>Username</span>
      <Input 
      type="text"
       id="username"
          {...register('username', { required:
            {
            value:true,
            message:'username is required'
            
          },})} 



        className='mt-1'/>
        <p className="text-red-500">{errors.username?.message}</p>
    </Label>

    <Label className="flex flex-col items-start"  htmlFor="email">
      <span className='font-medium'>Email</span>
      <Input
       type="email" 
       id="email" 
       {...register('email', {required:{
        value:true,
        message:'email is required',
        
       },
       validate:{
        notAdmin:(fieldValue)=>{
           return(
            fieldValue !=='admin@gmail.com'||'enter a valid email'
           )
        },
        notBlackListed:(fieldValue)=>{
            return(
              !fieldValue.endsWith('baddom00ain.com')|| 'This domain is not supported'
            )
        }
       }
      },
       

      )}
       className='mt-1'/>
     <p className="text-red-500">{errors.email?.message}</p>

    </Label>

    <Label className="flex flex-col items-start" htmlFor="channel">
      <span className='font-medium'>Channel</span>
      <Input
       type="text" 
       id="channel"
         {...register('channel',{required:{
            value:true,
            message:'channel name is required'
         },
        validate:(fieldValue)=>{
                return(
                  fieldValue !== 'Dotunchannel'|| 'enter correct channel'
                )
        }})}

        placeholder="Enter your channel name" 
        className='mt-1'/>
                <p className="text-red-500">{errors.channel?.message}</p>

    </Label>

    <button type="submit" className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors'>Submit</button>

  </form>
  <DevTool   control={control} />

</div>
    </div>
  )
}

export default YouTubeForm