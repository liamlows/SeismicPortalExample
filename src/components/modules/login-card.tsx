"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Dot, Loader2 } from "lucide-react";
import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const loginFormSchema = z.object({
  email: z.string().min(2, {
    message: "Email must be at least 2 characters.",
  }),
  password: z.string().min(2, {
    message: "Password must be at least 2 characters.",
  }),
});

export default function LoginCard() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData: z.infer<typeof loginFormSchema>) => {
    setLoading(true);
    await authClient.signIn.email(
      {
        email: formData.email,
        password: formData.password,
        rememberMe: false,
      },
      {
        onRequest: () => {
          toast.loading("Logging in...", { id: "login-toast" });
        },
        onSuccess: () => {
          toast.success("Login success!", { id: "login-toast" });
          setLoading(false);
          router.push("/");
        },
        onError: (ctx) => {
          setLoading(false);

          console.error(ctx);
          toast.error("Login failed! Please see console for error.", {
            id: "login-toast",
          });
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-md shadow-xl rounded-2xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Login</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="joe@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col justify-center items-center gap-4">
              {loading ? (
                <Button type="submit" disabled>
                  <Loader2 className="animate-spin" />
                  Login
                </Button>
              ) : (
                <Button type="submit">Login</Button>
              )}
              <Separator />
              <div className="flex justify-center items-center gap-1">
                <Link
                  className="text-muted-foreground hover:text-blue-500"
                  href="/register"
                >
                  Register
                </Link>
                <Dot />
                <Link
                  className="text-muted-foreground hover:text-blue-500"
                  href="/forgot-password"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
