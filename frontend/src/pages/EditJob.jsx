import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: "",
    category: "",
    budget: "",
  });

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    const res = await axios.get(`http://localhost:5000/job/${id}`);
    const job = res.data;

    setForm({
      title: job.title,
      description: job.description,
      skills: job.skills?.join(", "),
      category: job.category,
      budget: job.budget,
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/job/update/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Updated successfully ✅");
      navigate(`/job/${id}`);

    } catch (err) {
      console.log(err);
      alert("Update failed ❌");
    }
  };

  return (
    <div>
      <h2>Edit Job</h2>

      <form onSubmit={handleUpdate}>
        <input name="title" value={form.title} onChange={handleChange} />
        <br /><br />

        <textarea name="description" value={form.description} onChange={handleChange} />
        <br /><br />

        <input name="skills" value={form.skills} onChange={handleChange} />
        <br /><br />

        <input name="category" value={form.category} onChange={handleChange} />
        <br /><br />

        <input name="budget" value={form.budget} onChange={handleChange} />
        <br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditJob;