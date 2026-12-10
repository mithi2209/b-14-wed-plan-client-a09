"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Loader2, Save, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { uploadProfileImage } from "@/lib/uploadProfileImage/uploadProfileImage";

import type { User } from "@/types/common";

import ProfileAvatar from "./ProfileAvatar";

interface ProfileFormProps {
  user: User;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function getImageValidationError(file: File): string | null {
  if (!file.type.startsWith("image/")) {
    return "Please select a valid image file.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be smaller than 5MB.";
  }
  return null;
}

export default function ProfileForm({ user }: ProfileFormProps) {
  const [name, setName] = useState(user.name ?? "");
  const [imageUrl, setImageUrl] = useState(user.image ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState(user.image ?? "");
  const [isSaving, setIsSaving] = useState(false);

  const clearBlobPreview = useCallback((url: string) => {
    if (url.startsWith("blob:")) {
      URL.revokeObjectURL(url);
    }
  }, []);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = getImageValidationError(file);
    if (validationError) {
      toast.error(validationError);
      event.target.value = "";
      return;
    }

    clearBlobPreview(previewUrl);
    setImageFile(file);
    setImageUrl("");
    setPreviewUrl(URL.createObjectURL(file));
    event.target.value = "";
  };

  const resetImageSelection = () => {
    clearBlobPreview(previewUrl);
    setImageFile(null);
    setImageUrl(user.image ?? "");
    setPreviewUrl(user.image ?? "");
  };

  const handleCancel = () => {
    clearBlobPreview(previewUrl);
    setName(user.name ?? "");
    setImageFile(null);
    setImageUrl(user.image ?? "");
    setPreviewUrl(user.image ?? "");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      toast.error("Name is required.");
      return;
    }

    setIsSaving(true);
    try {
      let finalImageUrl = imageUrl.trim();

      if (imageFile) {
        finalImageUrl = await uploadProfileImage(imageFile);
      }

      const { error } = await authClient.updateUser({
        name: trimmedName,
        image: finalImageUrl || null,
      });

      if (error) {
        throw new Error(error.message || "Failed to update profile.");
      }

      try {
        await authClient.getSession();
      } 
      catch {
        // ignore refresh errors
      }

      toast.success("Profile updated successfully.");

      setImageFile(null);
      
      setImageUrl(finalImageUrl || "");
      setPreviewUrl(finalImageUrl || "");

    } 
    catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong while updating your profile.";
      toast.error(message);
    } 
    finally {
      setIsSaving(false);
    }
  };

  const hasImageChanged =
    Boolean(imageFile) || (previewUrl && previewUrl !== (user.image ?? ""));

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      <div className="flex flex-col gap-5 rounded-xl border border-border/60 bg-secondary/20 p-4 sm:flex-row sm:items-center sm:p-5">

        <ProfileAvatar
          user={{ ...user, name: name || user.name, image: previewUrl || user.image }}
          size="lg"
          className="size-20 shrink-0 sm:size-24"
        />
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-semibold text-foreground">Profile photo</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Upload a new image (max 5MB) or paste an image URL below.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="space-y-2">
          <Label htmlFor="profile-name" className="text-sm font-medium">
            Name
          </Label>
          <Input
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            autoComplete="name"
            disabled={isSaving}
            className="h-11 rounded-xl px-4 text-sm sm:h-12 bg-background"
          />
        </div>

        <div className="space-y-2">

          <Label htmlFor="profile-image-url" className="text-sm font-medium">
            Profile image URL
          </Label>

          <Input
            id="profile-image-url"
            type="url"
            value={imageUrl}
            onChange={(e) => {
              setImageUrl(e.target.value);
              if (!imageFile) setPreviewUrl(e.target.value);
            }}
            placeholder="https://example.com/photo.jpg"
            disabled={isSaving}
            className="h-11 rounded-xl px-4 text-sm sm:h-12 bg-background"
             
          />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Paste a direct image link, or upload a file below.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-image-file" className="text-sm font-medium">
            Upload new image
          </Label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:flex-1">
              
              <Upload className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="profile-image-file"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={isSaving}
                className="h-11 rounded-xl border-border/80 bg-muted/40 pl-10 pr-3 py-1.5 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:py-0 file:text-sm file:font-medium file:text-foreground focus-visible:bg-background sm:h-12 sm:py-3 file:text-center "
              />

            </div>
            {hasImageChanged && (
              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={resetImageSelection}
                disabled={isSaving}
                className="h-11 shrink-0 rounded-xl px-5 sm:h-12"
              >
                Reset
              </Button>
            )}
          </div>
          {imageFile && (
            <p className="text-xs text-muted-foreground">Selected: {imageFile.name}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground sm:max-w-sm">
          Your profile details may be shown to other users where applicable.
        </p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isSaving}
            className="h-11 rounded-xl px-6 sm:h-12"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving} className="h-11 gap-2 rounded-xl px-6 sm:h-12 sm:min-w-44">
            {isSaving ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="size-4" />
                Save changes
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}