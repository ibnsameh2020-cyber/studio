
"use client";

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { serverTimestamp, doc, setDoc, deleteDoc, Timestamp, collection, getDocs, updateDoc, getDoc } from 'firebase/firestore';
import Image from 'next/image';
import { CldUploadWidget } from 'next-cloudinary';
import { cn } from '@/lib/utils';
import { formatContent } from '@/ai/flows/format-article-flow';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, Edit, Upload, ShieldAlert, Download } from "lucide-react";
import { useFirestore } from '@/firebase/provider';
import { useCollection } from '@/firebase';
import type { Article, Resource, UserProfile } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const insightSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  category: z.string().min(3, "Category must be at least 3 characters."),
  headline: z.string().min(10, "Headline must be at least 10 characters."),
  hook: z.string().min(10, "The Hook must be at least 10 characters."),
  keyInsight: z.string().min(10, "Key Insight must be at least 10 characters."),
  content: z.string().optional(),
  language: z.enum(['ltr', 'rtl']).default('ltr'),
});
type InsightFormValues = z.infer<typeof insightSchema>;

const resourceSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  description: z.string().min(10, "Short description must be at least 10 characters."),
  content: z.string().min(50, "Full content must be at least 50 characters."),
  tags: z.string().min(3, "Please add at least one tag."),
  imageUrl: z.string().optional(),
  downloadUrl: z.string().url("Please enter a valid URL.").or(z.literal("")),
  language: z.enum(['ltr', 'rtl']).default('ltr'),
});
type ResourceFormValues = z.infer<typeof resourceSchema>;


type UploadWidgetResult = {
    info?: {
        secure_url: string;
    }
}

const createSlug = (title: string): string => {
  const latinSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  if (latinSlug) {
    return latinSlug;
  }
  
  return Math.random().toString(36).substring(2, 12);
};

const isRTL = (str: string) => {
  const rtlChars = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
  return rtlChars.test(str);
};


export default function AdminPage() {
  const { user, loading, isAdmin } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();

  const { data: articles, loading: articlesLoading } = useCollection<Article>('articles');
  const { data: resources, loading: resourcesLoading } = useCollection<Resource>('resources');
  const { data: users, loading: usersLoading } = useCollection<UserProfile>('users');
  
  const [editingInsightId, setEditingInsightId] = useState<string | null>(null);
  const [isProcessingInsight, setIsProcessingInsight] = useState(false);
  
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  const [isProcessingResource, setIsProcessingResource] = useState(false);

  const insightForm = useForm<InsightFormValues>({
    resolver: zodResolver(insightSchema),
    defaultValues: {
      title: "",
      category: "",
      headline: "",
      hook: "",
      keyInsight: "",
      content: "",
      language: "ltr",
    },
  });
  
  const resourceForm = useForm<ResourceFormValues>({
    resolver: zodResolver(resourceSchema),
    defaultValues: {
      title: "",
      description: "",
      content: "",
      tags: "",
      imageUrl: "",
      downloadUrl: "",
      language: "ltr",
    },
  });

  const imageUrl = resourceForm.watch("imageUrl");
  const resourceTitle = resourceForm.watch("title");
  const insightTitle = insightForm.watch("title");
  const insightLanguage = insightForm.watch("language");
  const resourceLanguage = resourceForm.watch("language");


  useEffect(() => {
    if (!loading && !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You do not have permission to access the admin panel.",
        variant: "destructive",
      });
      router.push('/');
    }
  }, [loading, isAdmin, router, toast]);

  useEffect(() => {
    if (isRTL(resourceTitle)) {
      resourceForm.setValue('language', 'rtl');
    } else if (resourceTitle) {
      resourceForm.setValue('language', 'ltr');
    }
  }, [resourceTitle, resourceForm]);
  
  useEffect(() => {
    if (isRTL(insightTitle)) {
        insightForm.setValue('language', 'rtl');
    } else if (insightTitle) {
        insightForm.setValue('language', 'ltr');
    }
  }, [insightTitle, insightForm]);
  

  const handleUploadSuccess = (result: UploadWidgetResult) => {
    if (result.info && typeof result.info.secure_url === 'string') {
        resourceForm.setValue('imageUrl', result.info.secure_url);
        toast({
            title: 'Image Uploaded',
            description: 'Your image has been successfully uploaded.',
        });
    } else {
        toast({
            title: 'Upload Failed',
            description: 'The upload was successful but no URL was returned.',
            variant: 'destructive'
        });
    }
  }

  const emptyInsightFormValues = {
      title: "",
      category: "",
      headline: "",
      hook: "",
      keyInsight: "",
      content: "",
      language: 'ltr' as 'ltr' | 'rtl',
  };

  const onInsightSubmit: SubmitHandler<InsightFormValues> = async (data) => {
    if (!firestore || !user) {
        toast({ title: "Error", description: "Firestore or user not available.", variant: "destructive" });
        return;
    }
    setIsProcessingInsight(true);
    try {
        const formattedContent = data.content ? await formatContent(data.content) : "";
        const slug = editingInsightId || createSlug(data.title);
        const insightRef = doc(firestore, "articles", slug);
        await setDoc(insightRef, {
            id: slug,
            ...data,
            content: formattedContent,
            authorId: user.uid,
            date: serverTimestamp(),
        }, { merge: true });
        toast({
            title: `Insight ${editingInsightId ? 'Updated' : 'Published'}!`,
            description: "Your new insight is now live.",
        });
        insightForm.reset(emptyInsightFormValues);
        setEditingInsightId(null);
    } catch (error: any) {
         toast({
            title: "Error",
            description: `Could not publish insight. ${error.message}`,
            variant: "destructive",
        });
    } finally {
        setIsProcessingInsight(false);
    }
  };

  const handleEditInsightClick = (insight: Article) => {
    setEditingInsightId(insight.id);
    insightForm.reset({
      ...insight,
      content: insight.content || "",
      language: insight.language || 'ltr',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteInsight = async (insightId: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, "articles", insightId));
      toast({
        title: "Insight Deleted",
        description: "The insight has been successfully removed.",
      });
    } catch (error: any) {
       toast({
        title: "Error",
        description: `Could not delete insight. ${error.message}`,
        variant: "destructive",
      });
    }
  };
  
  const cancelEditInsight = () => {
    setEditingInsightId(null);
    insightForm.reset(emptyInsightFormValues);
  }

  const emptyResourceFormValues = {
    title: "",
    description: "",
    content: "",
    tags: "",
    imageUrl: "",
    downloadUrl: "",
    language: 'ltr' as 'ltr' | 'rtl',
  };

  const onResourceSubmit: SubmitHandler<ResourceFormValues> = async (data) => {
    if (!firestore) {
        toast({ title: "Error", description: "Firestore not available.", variant: "destructive" });
        return;
    }

    setIsProcessingResource(true);

    try {
        const formattedContent = await formatContent(data.content);
        const slug = editingResourceId || createSlug(data.title);
        const resourceRef = doc(firestore, "resources", slug);

        // Fetch existing for downloadCount if editing
        let existingCount = 0;
        if (editingResourceId) {
            const snap = await getDoc(resourceRef);
            if (snap.exists()) {
                existingCount = snap.data().downloadCount || 0;
            }
        }

        await setDoc(resourceRef, {
            id: slug,
            title: data.title,
            description: data.description,
            imageUrl: data.imageUrl,
            downloadUrl: data.downloadUrl,
            downloadCount: existingCount,
            content: formattedContent,
            tags: data.tags.split(',').map(tag => tag.trim()),
            language: data.language,
            author: "Eng. Sameh Moussa",
            date: serverTimestamp(),
        }, { merge: true });

        toast({
            title: `Resource ${editingResourceId ? 'Updated' : 'Published'}!`,
            description: `Your resource is now ${editingResourceId ? 'updated' : 'available'}.`,
        });
        resourceForm.reset(emptyResourceFormValues);
        setEditingResourceId(null);
    } catch (error: any) {
        console.error("Publishing Failed:", error);
        toast({
            title: "Publishing Failed",
            description: error.message || "An unexpected error occurred and the resource was not saved.",
            variant: "destructive",
        });
    } finally {
        setIsProcessingResource(false);
    }
  };

  const handleEditResourceClick = (resource: Resource) => {
    setEditingResourceId(resource.id);
    resourceForm.reset({
      title: resource.title,
      description: resource.description,
      content: resource.content,
      tags: Array.isArray(resource.tags) ? resource.tags.join(', ') : '',
      imageUrl: resource.imageUrl || '',
      downloadUrl: resource.downloadUrl || '',
      language: resource.language || 'ltr',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleDeleteResource = async (resourceId: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, "resources", resourceId));
      toast({
        title: "Resource Deleted",
        description: "The resource has been successfully removed.",
      });
    } catch (error: any) {
       toast({
        title: "Error",
        description: `Could not delete resource. ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const cancelEditResource = () => {
    setEditingResourceId(null);
    resourceForm.reset(emptyResourceFormValues);
  }
  
  const formatDate = (date: any) => {
    if (!date) return '';
    const d = date instanceof Timestamp ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };


  if (loading) {
    return (
        <div className="flex h-screen items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }
  
  if (!isAdmin) {
    return (
        <div className="flex flex-col h-screen items-center justify-center bg-background p-4 text-center">
            <div className="mb-6 p-6 bg-destructive/10 rounded-full">
                <ShieldAlert className="w-16 h-16 text-destructive" />
            </div>
            <h1 className="text-3xl font-headline font-bold mb-2">Restricted Access</h1>
            <p className="text-muted-foreground max-w-md">You do not have administrative privileges to view this page. If you believe this is an error, please contact the site owner.</p>
            <Button className="mt-8" onClick={() => router.push('/')}>Return Home</Button>
        </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/4 h-[30rem] w-[30rem] bg-primary/20 rounded-full blur-3xl animate-blob-2"></div>
            <div className="absolute top-1/2 left-1/2 h-[20rem] w-[20rem] bg-accent/20 rounded-full blur-3xl animate-blob-1"></div>
            <div className="absolute -bottom-1/4 right-1/4 h-[25rem] w-[25rem] bg-primary/10 rounded-full blur-3xl animate-blob-3"></div>
            <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] bg-accent/10 rounded-full blur-3xl animate-blob-4"></div>
            <div className="absolute top-1/4 right-1/3 h-[22rem] w-[22rem] bg-primary/15 rounded-full blur-3xl animate-blob-5"></div>
            <div className="absolute bottom-1/3 left-1/4 h-[28rem] w-[28rem] bg-accent/15 rounded-full blur-3xl animate-blob-6"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-8">Admin Panel</h1>

            <Tabs defaultValue="articles" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                    <TabsTrigger value="articles">Manage Insights</TabsTrigger>
                    <TabsTrigger value="resources">Manage Resources</TabsTrigger>
                    <TabsTrigger value="users">User Data</TabsTrigger>
                </TabsList>
                <TabsContent value="articles">
                    <p className="text-muted-foreground mb-8">
                        {editingInsightId ? `Editing insight: ${editingInsightId}` : "Create a new public insight."}
                    </p>
                    <Form {...insightForm}>
                        <form 
                            onSubmit={insightForm.handleSubmit(onInsightSubmit)} 
                            className={cn(
                                "space-y-8 bg-card/30 backdrop-blur-sm border border-border/20 rounded-2xl p-8 shadow-xl mb-16",
                                insightLanguage === 'rtl' && 'font-arabic'
                            )}
                            dir={insightLanguage}
                        >
                            <FormField control={insightForm.control} name="title" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Internal Title</FormLabel>
                                    <FormControl><Input placeholder="e.g., AI in PMOs Q2" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={insightForm.control} name="category" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <FormControl><Input placeholder="e.g., Strategic Advisory" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={insightForm.control} name="headline" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Headline</FormLabel>
                                    <FormControl><Textarea placeholder="The main, bold statement or title of the insight" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={insightForm.control} name="hook" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>The Hook</FormLabel>
                                    <FormControl><Textarea placeholder="A compelling sentence or question to draw the reader in" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={insightForm.control} name="keyInsight" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Key Insight (Summary)</FormLabel>
                                    <FormControl><Textarea placeholder="The core takeaway or conclusion" {...field} /></FormControl>
                                    <FormDescription>
                                        Tip: To embed a link, use markdown format: `[display text](https://example.com)`
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={insightForm.control} name="content" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Insight Content (Optional)</FormLabel>
                                    <FormControl><Textarea placeholder="Extended details for the detail page. Will be auto-formatted by AI." rows={10} {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            
                            <div className="flex gap-4" dir="ltr">
                                {editingInsightId && (
                                    <Button type="button" variant="outline" onClick={cancelEditInsight} className="w-full">Cancel</Button>
                                )}
                                <Button type="submit" size="lg" className="w-full group" disabled={insightForm.formState.isSubmitting || isProcessingInsight}>
                                    {isProcessingInsight ? (
                                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Saving...</>
                                    ) : (editingInsightId ? 'Update Insight' : 'Publish Insight')}
                                </Button>
                            </div>
                        </form>
                    </Form>
                     <div className="space-y-8">
                        <h2 className="text-2xl md:text-4xl font-headline font-bold">Existing Insights</h2>
                        {articlesLoading ? (
                            <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
                        ) : (
                            <div className="space-y-4">
                                {articles?.map(insight => (
                                    <Card key={insight.id} className="bg-card/30 backdrop-blur-sm border border-border/20 shadow-lg flex flex-col sm:flex-row justify-between sm:items-center p-4 gap-4">
                                        <CardHeader className="p-0">
                                            <CardTitle className="text-lg font-headline">{insight.headline}</CardTitle>
                                            <CardDescription>{insight.category}</CardDescription>
                                        </CardHeader>
                                        <CardFooter className="p-0 flex gap-2">
                                            <Button variant="outline" size="icon" onClick={() => handleEditInsightClick(insight)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild><Button variant="destructive" size="icon"><Trash2 className="w-4 h-4" /></Button></AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>This will permanently delete this insight.</AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDeleteInsight(insight.id)}>Delete</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="resources">
                    <p className="text-muted-foreground mb-8">
                        {editingResourceId ? `Editing resource: ${editingResourceId}` : "Create a new members-only resource."}
                    </p>
                    <Form {...resourceForm}>
                        <form 
                        onSubmit={resourceForm.handleSubmit(onResourceSubmit)} 
                        className={cn(
                            "space-y-8 bg-card/30 backdrop-blur-sm border border-border/20 rounded-2xl p-8 shadow-xl mb-16",
                            resourceLanguage === 'rtl' && 'font-arabic'
                        )}
                        dir={resourceLanguage}
                        >
                            <FormField
                                control={resourceForm.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter resource title" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={resourceForm.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Short Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="A brief summary of the resource" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <FormItem dir="ltr">
                                <FormLabel>Cover Image</FormLabel>
                                <div className="flex items-center gap-4">
                                    <CldUploadWidget
                                        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                                        onSuccess={handleUploadSuccess}
                                        options={{
                                            sources: ['local', 'url', 'camera'],
                                            multiple: false,
                                        }}
                                    >
                                        {({ open }) => {
                                            return (
                                                <Button type="button" variant="outline" onClick={() => open()}>
                                                    <Upload className="mr-2 h-4 w-4" />
                                                    Upload
                                                </Button>
                                            );
                                        }}
                                    </CldUploadWidget>

                                    {imageUrl && (
                                    <div className="relative w-32 h-20 rounded-md overflow-hidden">
                                        <Image src={imageUrl} alt="Uploaded preview" fill className="object-cover" />
                                    </div>
                                    )}
                                </div>
                                <FormControl>
                                    <Input type="hidden" {...resourceForm.register("imageUrl")} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                                <FormField
                                    control={resourceForm.control}
                                    name="downloadUrl"
                                    render={({ field }) => (
                                        <FormItem dir="ltr">
                                            <FormLabel>Download Link (PDF/Asset URL)</FormLabel>
                                            <FormControl>
                                                <div className="flex gap-2">
                                                    <div className="p-2 bg-primary/10 rounded-md"><Download className="w-5 h-5 text-primary" /></div>
                                                    <Input placeholder="https://res.cloudinary.com/.../file.pdf" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormDescription>Link to a PDF or professional asset members can download.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={resourceForm.control}
                                name="content"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Full Content</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                        placeholder="Write the full resource content here." 
                                        rows={15} 
                                        {...field}
                                        className={cn(resourceLanguage === 'rtl' && 'text-lg')}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={resourceForm.control}
                                name="tags"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Tags (comma-separated)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., React, Firebase, Web Dev" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex gap-4" dir="ltr">
                            {editingResourceId && (
                                <Button type="button" variant="outline" onClick={cancelEditResource} className="w-full">
                                    Cancel
                                </Button>
                            )}
                            <Button type="submit" size="lg" className="w-full group" disabled={resourceForm.formState.isSubmitting || isProcessingResource}>
                                {(resourceForm.formState.isSubmitting || isProcessingResource) ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        {editingResourceId ? 'Updating...' : 'Publishing...'}
                                    </>
                                ) : (editingResourceId ? 'Update Resource' : 'Publish Resource')}
                            </Button>
                            </div>
                        </form>
                    </Form>
                    <div className="space-y-8">
                        <h2 className="text-2xl md:text-4xl font-headline font-bold">Existing Resources</h2>
                        {resourcesLoading ? (
                            <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
                        ) : (
                            <div className="space-y-4">
                                {resources?.map(resource => (
                                    <Card key={resource.id} className="bg-card/30 backdrop-blur-sm border border-border/20 shadow-lg flex flex-col sm:flex-row justify-between sm:items-center p-4 gap-4">
                                        <CardHeader className="p-0">
                                            <CardTitle className="text-lg font-headline">{resource.title}</CardTitle>
                                            <CardDescription>
                                                Published on: {formatDate(resource.date)} | Downloads: {resource.downloadCount || 0}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardFooter className="p-0 flex gap-2">
                                            <Button variant="outline" size="icon" onClick={() => handleEditResourceClick(resource)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="destructive" size="icon">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the resource.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeleteResource(resource.id)}>
                                                    Delete
                                                </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                            </AlertDialog>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="users">
                    <h2 className="text-2xl md:text-4xl font-headline font-bold mb-4">User Data</h2>
                    <p className="text-muted-foreground mb-8">
                        A list of all registered users in your application.
                    </p>
                    <Card className="bg-card/30 backdrop-blur-sm border border-border/20 shadow-xl">
                        <CardHeader>
                            <CardTitle>Registered Users</CardTitle>
                            <CardDescription>Total users: {users?.length ?? 0}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {usersLoading ? (
                                <div className="flex justify-center items-center h-48">
                                    <Loader2 className="h-8 w-8 animate-spin" />
                                </div>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>User</TableHead>
                                            <TableHead>Email</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users?.map(user => (
                                            <TableRow key={user.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-4">
                                                        <Avatar>
                                                            <AvatarImage src={user.photoURL || ''} />
                                                            <AvatarFallback>{user.displayName?.charAt(0).toUpperCase()}</AvatarFallback>
                                                        </Avatar>
                                                        <span className="font-medium">{user.displayName}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{user.email}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
          </div>
        </div>
    </div>
  );
}
