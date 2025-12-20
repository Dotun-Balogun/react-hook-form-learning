import { useFieldArray, useForm, type FieldErrors } from "react-hook-form"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { DevTool } from "@hookform/devtools"
import { Button } from "../components/ui/button"
import { useEffect } from "react"

// youTube Form types
type FormValues = { 
    username: string;
    email: string;
    channel: string;
    // nested value
    social:{
      twitter:string,
      facebook:string,
    },
    phoneNumbers:string[],
    phNumber:{
      number:string
    }[],
    age:number,
    dob:Date
 
}
const YouTubeForm = () => {
let renderCount =0

renderCount++

const form = useForm<FormValues>({
  // default values
  defaultValues:{
    username:'Dotun',
    email:"dotun@gmail.com",
    channel:"codeLight",
    // nested object
    social:{   
      twitter:'twitter/X',
      facebook:'facebook'
    },
    phoneNumbers:['08723445678','09123445678'],
    phNumber:[{number:'09888888888'}],
    age:0,
    dob:new Date()
  },
  mode:'all'
})

// destructuring UseForm object
const {register, control, handleSubmit, formState, watch , getValues,setValue,reset} = form 
// touch and dirty state
const {
  errors,
  touchedFields, 
  dirtyFields,
  isDirty,isValid,
  isSubmitting,
  isSubmitted,
  isSubmitSuccessful,
submitCount
} = formState
// console.log({touchedFields,dirtyFields,isDirty})
console.log('isSubmitting',isSubmitting,'isSubmitted',isSubmitted,'isSubmittedSuccessful',isSubmitSuccessful,'submitCount',submitCount);

// submit handle
const onSubmit =(data:FormValues)=>{
    console.log('FormValues submitted',data)
}


// destructuring useFieldArray to get fields, append and remove
const{fields,append, remove} = useFieldArray({
  name:'phNumber',
  control
})


// watch  Field
const watchUsername = watch('username')
// passing arugment as array to watch field
const watchFieldArray = watch(['email', 'channel'])
// watch form with no argument
const watchForm = watch()


// perfoming side effect with the fall back version of watch

useEffect(
  ()=>{
     const subscription = watch((value)=>{
      console.log(value)
     })
     return subscription.unsubscribe
  }
  ,[]
)

// getValue Handle
 const handleGetValues=()=>{
    console.log('get value', getValues('username'))
 }

 //setValue handle
 const handleSetValue =()=>{
  setValue( 'username','',
    {
      shouldValidate:true,
      shouldTouch:true,
      shouldDirty:true
    }
  )
 }
//  onError for handling erros
const onError =(errors:FieldErrors<FormValues>)=>{
   console.log('Form erros',errors)
}

useEffect(()=>{
if(isSubmitSuccessful){
  reset()
}
},[isSubmitSuccessful])
  return (
  // ui
    <div className='flex flex-col items-center justify-center h-screen'>
        <h1 className='text-2xl font-bold text-center'>YouTube channel Form({renderCount/2})</h1>
        <h1 className='text-base font-bold'>Watched Value:{watchUsername}</h1>
        <h1 className='text-base font-bold'>Watched Value Array:{watchFieldArray}</h1>
        <h1 className='text-base font-bold'>WatchFom:{JSON.stringify(watchForm)}</h1>
<div className='max-w-2xl border  p-4 rounded-lg  '>
    
  <form onSubmit={handleSubmit(onSubmit,onError)} noValidate className='grid grid-cols-3 place-items-center gap-4'>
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

     <Label className="flex flex-col items-start " htmlFor="twitter">
      <span className='font-medium'>twitter</span>
      <Input 
      type="text"
       id="twitter"
          {...register("social.twitter", { required:
            {
            value:true,
            message:'twitter is required'
            
          },})} 

        className='mt-1'/>
                        <p className="text-red-500">{errors.social?.twitter?.message}</p>

    </Label>

     <Label className="flex flex-col items-start " htmlFor="facebook">
      <span className='font-medium'>facebook</span>
      <Input 
      type="text"
       id="facebook"         
        {...register('social.facebook', { required:
            {
            value:true,
            message:'facebook is required'
            
          },})} 


        className='mt-1'/>
        <p className="text-red-500">{errors.social?.facebook?.message}</p>
    </Label>

   <div className='flex flex-col gap-4'>
<Label className="flex flex-col items-start " htmlFor="primary-phone">
      <span className='font-medium'>primary phone</span>
      <Input 
      type="text"
       id="primary-phone"         
        {...register('phoneNumbers.0', { required:
            {
            value:true,
            message:'primary phone number is required'
            
          },
          minLength:{
            value:11,
            message:'must be 11 digit'
          }
        })} 


        className='mt-1'/>
        {/* <p className="text-red-500">{errors.phoneNumbers?}</p> */}
    </Label>


<Label className="flex flex-col items-start " htmlFor="secondary-phone">
      <span className='font-medium'>secondary phone</span>
      <Input 
      type="text"
       id="secondary-phone"         
        {...register('phoneNumbers.1', { required:
            {
            value:true,
            message:'secondary phone number is required'
            
          },
          minLength:{
            value:11,
            message:'must be 11 digit'
          }
        })} 


        className='mt-1'/>
        <p className="text-red-500">{errors.phoneNumbers?.message}</p>
    </Label>


   
   </div>



   {/* Dynamic Fields */}
   <div>
  <h1>List of phone numbers</h1>
  <Label className="flex flex-col items-start " htmlFor="other-phoneNumbers">
      <span className='font-medium'></span>
      {
        fields.map((field,index)=>{
          return (
            <div key={field.id} className="flex flex-col items-center gap-2">
              <Input 
                type="text"
                id={`other-phoneNumber-${index}`}         
                {...register(`phNumber.${index}.number` as const, { required:
                  {
                    value:true,
                    message:'other  phone number is required'
                  },
                  maxLength:{
                    value:11,
                    message:'must be 11 digit'
                  }
                })} 
                className='mt-1'
              />
              {index > 0 && 
                <Button variant={'destructive'} onClick={()=>remove(index)}>
                  Remove phone number
                </Button>
              }
            </div>
          )
        })
      }
      
        <p className="text-red-500">{errors.phoneNumbers?.message}</p>
        <Button onClick={()=>append({number:''})}>
            Add Phone Number
        </Button>
    </Label>

</div>
  {/* value as Number  */}
   <Label className="flex flex-col items-start " htmlFor="age">
      <span className='font-medium'>age</span>
      <Input 
      type="number"
       id="age"
          {...register('age', {
            valueAsNumber: true,
            required: {
              value: true,
              message: 'age is required'
            }
          })} 
        className='mt-1'/>
        <p className="text-red-500">{errors.age?.message}</p>
    </Label>

{/* value as Date */}
<Label className="flex flex-col items-start " htmlFor="dob">
      <span className='font-medium'>Date of Birth</span>
      <Input 
      type="date"
       id="dob"
          {...register('dob', {
            valueAsDate: true,
            required: {
              value: true,
              message: 'dob is required'
            }
          })} 
        className='mt-1'/>
        <p className="text-red-500">{errors.dob?.message}</p>
    </Label>



    <button type="submit"  disabled={!isDirty|| !isValid||!isSubmitting} className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors'>Submit</button>
  {/* Get value */}
    <Button type="button" variant={"outline"} onClick={handleGetValues}>
               Get value
    </Button> 
    <Button type="button" variant={"outline"} onClick={handleSetValue}>
               set value
    </Button>
    <Button  variant={"destructive"} type="button" onClick={()=>reset()}>
  reset
    </Button>
  </form>
  <DevTool   control={control} />
</div>
</div>
  )
}

export default YouTubeForm