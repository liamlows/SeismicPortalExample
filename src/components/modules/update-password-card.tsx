"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  currentPassword: z.string().min(2, {
    message: "Password must be at least 2 characters.",
  }),
  newPassword: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/(?=.*[a-z])/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/(?=.*[A-Z])/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/(?=.*\d)/, { message: "Password must contain at least one number" })
    .regex(/(?=.*[^\w\s])/, {
      message: "Password must contain at least one symbol (e.g. !@#$%)",
    }),
});

export default function UpdatePasswordCard() {
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
  });

  const onSubmit = async (formData: z.infer<typeof formSchema>) => {
    setLoading(true);
    await authClient.changePassword(
      {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        revokeOtherSessions: true,
      },
      {
        onRequest: () => {
          toast.loading("Changing password...", {
            id: "change-password-toast",
          });
        },
        onSuccess: () => {
          toast.success("Changed password!", { id: "change-password-toast" });
          setLoading(false);
        },
        onError: (ctx) => {
          setLoading(false);

          console.error(ctx);
          toast.error(
            "Failed to change password! Please see console for error.",
            {
              id: "change-password-toast",
            }
          );
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-md shadow-xl rounded-2xl">
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormDescription>
                    Must be at least 8 characters long and have a lowercase,
                    uppercase, symbol, and number.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col justify-center items-center gap-4">
              {loading ? (
                <Button type="submit" disabled>
                  <Loader2 className="animate-spin" />
                  Change Password
                </Button>
              ) : (
                <Button type="submit">Change Password</Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
