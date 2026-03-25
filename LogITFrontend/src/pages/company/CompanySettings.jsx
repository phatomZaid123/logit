import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Save } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import LogITLogo from "../../assets/LogITLogo.jpeg";

function CompanySettings() {
  const { api, refreshUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company_address: "",
    job_title: "",
    contact_person_name: "",
    contact_person_email: "",
  });
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [profilePreview, setProfilePreview] = useState(LogITLogo);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/auth/users/me");
        const me = response.data?.user || {};
        setForm({
          name: me.name || "",
          email: me.email || "",
          company_address: me.company_address || "",
          job_title: me.job_title || "",
          contact_person_name: me.contact_person?.name || "",
          contact_person_email: me.contact_person?.email || "",
        });
        setProfilePreview(
          me.profile_image
            ? `http://localhost:5000${me.profile_image}`
            : LogITLogo,
        );
      } catch (error) {
        toast.error("Failed to load profile");
      }
    };

    load();
  }, [api]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("company_address", form.company_address);
      formData.append("job_title", form.job_title);
      formData.append("contact_person_name", form.contact_person_name);
      formData.append("contact_person_email", form.contact_person_email);
      if (profileImageFile) {
        formData.append("profileImage", profileImageFile);
      }

      await api.put("/auth/users/me", formData);
      await refreshUser();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your company account settings.</p>
      </div>

      <Card elevated>
        <CardHeader withBorder>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Update your company details</CardDescription>
        </CardHeader>
        <CardContent padding="lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image
              </label>
              <div className="flex items-center gap-4">
                <img
                  src={profilePreview}
                  alt="Profile"
                  className="h-14 w-14 rounded-full border border-gray-200 object-cover"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setProfileImageFile(file);
                    if (file) {
                      setProfilePreview(URL.createObjectURL(file));
                    }
                  }}
                  className="w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-purple-100 file:px-3 file:py-2 file:text-purple-700 hover:file:bg-purple-200"
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Default image is LogIT logo until you upload your own photo.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Address
              </label>
              <input
                type="text"
                value={form.company_address}
                onChange={(e) =>
                  handleChange("company_address", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title
              </label>
              <input
                type="text"
                value={form.job_title}
                onChange={(e) => handleChange("job_title", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Person Name
                </label>
                <input
                  type="text"
                  value={form.contact_person_name}
                  onChange={(e) =>
                    handleChange("contact_person_name", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Person Email
                </label>
                <input
                  type="email"
                  value={form.contact_person_email}
                  onChange={(e) =>
                    handleChange("contact_person_email", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <Button
              variant="primary"
              className="mt-4"
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={18} className="mr-2" /> Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default CompanySettings;
