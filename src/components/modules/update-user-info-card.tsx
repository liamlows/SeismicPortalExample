"use client";

import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name is too long" })
    .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/, {
      message: "Name may contain only letters, spaces, hyphens or apostrophes",
    }),
});

export default function UpdateUserInfoCard() {
  const [loading, setLoading] = useState(false);

  const { data: session } = authClient.useSession();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
    },
  });

  useEffect(() => {
    if (session?.user.name) form.setValue("name", session.user.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.name]);

  const onSubmit = async (formData: z.infer<typeof formSchema>) => {
    setLoading(true);
    await authClient.updateUser(
      {
        name: formData.name,
      },
      {
        onRequest: () => {
          toast.loading("Updating user info...", {
            id: "user-info-update-toast",
          });
        },
        onSuccess: () => {
          toast.success("User info updated!", { id: "user-info-update-toast" });
          setLoading(false);
        },
        onError: (ctx) => {
          setLoading(false);

          console.error(ctx);
          toast.error(
            "Failed to update user info! Please see console for error.",
            {
              id: "user-info-update-toast",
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Joe Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col justify-center items-center gap-4">
              {loading ? (
                <Button type="submit" disabled>
                  <Loader2 className="animate-spin" />
                  Update User Info
                </Button>
              ) : (
                <Button type="submit">Update User Info</Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
