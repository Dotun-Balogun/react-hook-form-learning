import { useForm } from "react-hook-form"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"


const YouTubeForm = () => {
const form = useForm()
const {register} = form

  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <h1 className='text-2xl font-bold text-center'>YouTube channel Form</h1>
<div className='max-w-md border  p-4 rounded-lg  '>
    
  <form className='flex flex-col gap-4'>
    <Label className="flex flex-col items-start " htmlFor="username">
      <span className='font-medium'>Username</span>
      <Input type="text" id="username" placeholder="Enter your username" className='mt-1'/>
    </Label>

    <Label className="flex flex-col items-start"  htmlFor="email">
      <span className='font-medium'>Email</span>
      <Input type="email" id="email" placeholder="Enter your email" className='mt-1'/>
    </Label>

    <Label className="flex flex-col items-start" htmlFor="channel">
      <span className='font-medium'>Channel</span>
      <Input type="text" id="channel" placeholder="Enter your channel name" className='mt-1'/>
    </Label>

    <button type="submit" className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors'>Submit</button>

  </form>

</div>
    </div>
  )
}

export default YouTubeForm