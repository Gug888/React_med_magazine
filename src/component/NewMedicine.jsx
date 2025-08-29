import { useForm } from 'react-hook-form';

export const NewMedicine = ({ company, add }) => {
    const { register, handleSubmit,reset, formState: { errors } } = useForm()
    const save = (data) => {
        console.log(data);
        add(data)
        reset()
    }
    return (<div>
        <form onSubmit={handleSubmit(save)}>
            <input type="text" className="form-control" placeholder="medicine name..." {...register('name',
                {
                    required: 'enter medicine name',
                    pattern:{
                        value:/^[a-zA-z]+$/,
                        message:"enther only text"
                    },
                    minLength: {
                        value: 4,
                        message: 'min length of text must be 4 letters'
                    }
                }
            )} />
        {errors.name&&<small className='text-danger'>{errors.name?.message}</small>}

            <input type="text" className="form-control" placeholder="medicine price..." {...register('price',
            {
                required:'enter medicine price',
                pattern:{
                    value:/^[0-9]+$/,
                    message:'price must be number',
                }

            }
            )} />
            {errors.price&&<small className='text-danger'>{errors.price?.message}</small>}

            <input type="text" className="form-control" placeholder="medicine count..." {...register('count',
            {required:'enter count',
            maxLength:{
                value:4,
                message:"count cant be more than 1000",
            },
            pattern:{
                value:/^[0-9]+$/,
                message:"count must be number"      
            }
        }
            )} />
            {errors.count&&<small className='text-danger'>{errors.count?.message}</small>}
            <select className="form-control" multiple {...register('company',
            {required:"chose company"}
            )}>
               

                {company.map((elm,i) => {
                    return (<option key={i} value={elm}>{elm}</option>)
                })}

            </select>
            {errors.company&&<small className='text-danger'>{errors.company?.message}</small>}
            <textarea className="form-control" placeholder="about medicine..." style={{ resize: 'none' }}
                {...register('description',{
                    required:"enter description",
                    minLength:{
                        value:8,
                        message:"your description about this medicine are short"
                    },
                    pattern:{
                        value:/^[a-zA-z,0-9]+$/,
                        message:"you can enter text or number,but not symbols"
                    }
                }
                )}></textarea>
                {errors.description&&<small className='text-danger'>{errors.description?.message}</small>}
            <button className="form-control btn btn-success">Add</button>

        </form>
    </div>)
}