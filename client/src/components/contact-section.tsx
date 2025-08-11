import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  insertContactMessageSchema,
  type InsertContactMessage,
} from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Nachricht gesendet!",
        description:
          data.message ||
          "Vielen Dank für Ihre Nachricht. Ich werde mich bald bei Ihnen melden.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Fehler beim Senden",
        description:
          "Entschuldigung, es gab einen Fehler beim Senden Ihrer Nachricht. Bitte versuchen Sie es später erneut.",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            data-testid="heading-contact"
          >
            Kontakt
          </h2>

          <div>
            {/* Contact Info */}
            <div>
              <h3
                className="text-2xl font-semibold mb-8 text-center"
                data-testid="heading-lets-talk"
              >
                Lassen Sie uns sprechen
              </h3>
              <p className="text-gray-600 mb-8 text-center">
                Ich freue mich über Ihre Nachricht und neue berufliche
                Möglichkeiten. Kontaktieren Sie mich gerne für Projekte oder
                Kooperationen.
              </p>

              <div className="flex justify-center items-center ">
                <div className="space-y-6">
                  <div
                    className="flex items-center"
                    data-testid="contact-email"
                  >
                    <div className="bg-primary text-white p-3 rounded-lg mr-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">E-Mail</p>
                      <a
                        href="mailto:eskhmelev@gmail.com"
                        className="text-primary hover:underline"
                      >
                        eskhmelev@gmail.com
                      </a>
                    </div>
                  </div>

                  <div
                    className="flex items-center"
                    data-testid="contact-location"
                  >
                    <div className="bg-primary text-white p-3 rounded-lg mr-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Standort</p>
                      <p className="text-gray-600">
                        Ettlingen 76275, Deutschland
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            {/* <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3
                className="text-xl font-semibold mb-6"
                data-testid="heading-send-message"
              >
                Nachricht senden
              </h3>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                  data-testid="form-contact"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ihr vollständiger Name"
                            {...field}
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-Mail *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="ihre.email@beispiel.de"
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Betreff</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Betreff Ihrer Nachricht"
                            {...field}
                            data-testid="input-subject"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nachricht *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ihre Nachricht..."
                            rows={5}
                            {...field}
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-secondary"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit"
                  >
                    {contactMutation.isPending ? (
                      "Wird gesendet..."
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        Nachricht senden
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
