"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from "@/components/ui/card";

import { z } from "zod";
import {  useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import{Form,FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Alert, AlertTitle} from "@/components/ui/alert";
import{OctagonAlertIcon} from "lucide-react";
import { authClient } from '@/lib/auth-client';
import {FaGoogle,FaGithub} from "react-icons/fa";



const formSchema = z.object({
    name: z.string().min(1,{message:"Name is required"}),
    email: z.string().email(),
    password: z.string().min(1,{message:"Password is required"}),
    confirmPassword: z.string().min(1,{message:"Password is required"}),
})
.refine((data) => data.password === data.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] })




export const SignUpView = () => {
    
    const router = useRouter();
    const[error,setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false)

    const onsubmit = (data: z.infer<typeof formSchema>) => {
        setError(null);
        setPending(true);

        const error = authClient.signUp.email({
            name: data.name,
            email: data.email,
            password: data.password,
            callbackURL: "/"
        },
        {
            onSuccess: () => {
                router.push("/");
                setPending(false);
                
            },
            onError: ({error}) => {
                setPending(false);
                setError(error.message);
            }
        })
    }

    const onSocial = (provider: "github" | "google") => {
        setError(null);
        setPending(true);

        const error = authClient.signIn.social({
            provider: provider,
            callbackURL: "/"
        },
        {
            onSuccess: () => {
                setPending(false);
                
            },
            onError: ({error}) => {
                setPending(false);
                setError(error.message);
            }
        })
    }


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name : "",
            email: "",
            password: "",
            confirmPassword: "",
        },  
    })
  
    let rotation = 0;
    function increaseSize(e: { target: any; }) {
        const el = e.target;
        el.style.transition = "transform 0.5s ease";
        el.style.transform = `scale(1.3) rotate(${rotation + 45}deg)`;
    }

    function resetSize(e: { target: any; }) {
        const el = e.target;
        
        el.style.transition = "transform 0.5s ease";
        el.style.transform = `scale(1) rotate(${rotation}deg)`;
    }

    function onClick(e: { target: any; }) {
        const el = e.target;
        rotation += 180;
        el.style.transition = "transform 0.5s ease";
        el.style.transform = `scale(1.3) rotate(${rotation}deg)`;
    }
   
    return (
        <div className = "flex flex-col gap-6">   
            <Card className = "overflow-hidden p-0">
                <CardContent className = "grid p-0 md:grid-cols-2">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onsubmit)} className = "p-6 md: pd-8"> 
                            <div className = "flex flex-col gap-6">
                                <div className = "flex flex-col items-center text-center">
                                    <h1 className = "text-2xl font-bold">
                                        Let&apos;s get Started
                                    </h1>
                                    <p className = "text-muted-foregroud text-to-balance">
                                        Create your account 
                                    </p>

                                </div>
                                <div className = "grid gap-3">
                                    <FormField name = "name" control = {form.control}
                                    render = {({field}) =>(
                                        <FormItem>
                                            <FormLabel className = "after:content-['*'] after:text-red-500">
                                                Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input type = "text" placeholder = "john doe" 
                                                {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} /> 
                                </div>
                                <div className = "grid gap-3">
                                    <FormField name = "email" control = {form.control}
                                    render = {({field}) =>(
                                        <FormItem>
                                            <FormLabel className = "after:content-['*'] after:text-red-500">
                                                Email
                                            </FormLabel>
                                            <FormControl>
                                                <Input type = "email" placeholder = "m@example.com" 
                                                {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} /> 
                                </div>
                                <div className = "grid gap-3">
                                    <FormField name = "password" control = {form.control}
                                    render = {({field}) =>(
                                        <FormItem>
                                            <FormLabel className = "after:content-['*'] after:text-red-500">
                                                Password
                                            </FormLabel>
                                            <FormControl>
                                                <Input type = "password" placeholder = "**********" 
                                                {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} /> 
                                </div>
                                <div className = "grid gap-3">
                                    <FormField name = "confirmPassword" control = {form.control}
                                    render = {({field}) =>(
                                        <FormItem>
                                            <FormLabel className = "after:content-['*'] after:text-red-500">
                                                Confirm Password
                                            </FormLabel>
                                            <FormControl>
                                                <Input type = "password" placeholder = "**********" 
                                                {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} /> 
                                </div>
                                {!!error && (
                                    <Alert className = "bg-destructive/10  border-none">
                                        <OctagonAlertIcon className = "h-4 w-4 text-destructive" />
                                        <AlertTitle>{error}</AlertTitle>
                                    </Alert>
                                )}
                                <Button disabled = {pending} type = "submit" className = "w-full">Sign Up</Button>
                                <div className = "after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                <span className = "bg-card text-muted-foreground relative z-10  px-2">
                                    Or continue with
                                </span>
                                 </div>
                                 <div className ="grid grid-cols-2 gap-4">
                                    <Button onClick={()=>{onSocial("google")
                                    }}  disabled = {pending} variant = "outline" type = "button" className = "w-full">
                                        <img src = "google.svg" alt = "Image" className = "h-4 w-4" />
                                    </Button>
                                    <Button onClick={()=>{onSocial("github")
                                    }}  disabled = {pending} variant = "outline" type = "button" className = "w-full">
                                        <img src = "github.svg" alt = "Image" className = "h-4 w-4" />
                                    </Button>
                                 </div>
                                 <div className = "text-center text-sm">
                                    Already have an account? {" "}<Link href = "/sign-in" className = "underline underline-offset-4   hover:text-primary">
                                    Sign In</Link>
                                 </div>
                            </div>
                        </form>
                    </Form>



                    <div className = "bg-radial from-sidebar-accent to-sidebar relative hidden md:flex flex-col gap-y-4 items-center justify-center"> 
                        <img onClick = {onClick} onMouseEnter={increaseSize}
      onMouseLeave={resetSize} src = "logo.svg" alt = "Image" className = "h-23 w-23" />
                        <p className = "text-2xl font-bold text-primary"> Hello You</p>
                    </div>

                </CardContent>
            </Card>

            <div className = "text-muted-foreground text-center text-xs text-balance [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary">
                By clicking continue, you agree to out <a href = "#">Terms of Service</a> and <a href = "#">Privacy Policy</a>
            </div>
        </div>
    )
};