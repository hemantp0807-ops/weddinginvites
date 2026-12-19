
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Eye } from "lucide-react";
import { toPng } from "html-to-image";
import { InvitationView, Sheet } from "./Invitation";
import templates from "../data/templates";
import "./CreateInvitation.css";

function CreateInvitation() {

  const { templateId } = useParams();

  const template = templates.find(
    (item) => item.id === templateId
  );

  const [draft] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vv-draft")) || {}; } catch { return {}; }
  });
  const [details, setDetails] = useState(draft.details || {
    bride: "Priya",
    groom: "Aarav",
    date: "20 February 2027",
    venue: "Jaipur, Rajasthan",
    message:
      "Together with our families, we invite you to celebrate our wedding.",
  });

  const [functions, setFunctions] = useState(draft.functions || [
    {
      id: 1,
      name: "Haldi",
      date: "18 February 2027",
      time: "10:00 AM",
      venue: "Family Residence",
    },
    {
      id: 2,
      name: "Mehendi",
      date: "19 February 2027",
      time: "04:00 PM",
      venue: "Garden Venue",
    },
    {
      id: 3,
      name: "Sangeet",
      date: "19 February 2027",
      time: "07:00 PM",
      venue: "Royal Palace",
    },
    {
      id: 4,
      name: "Wedding",
      date: "20 February 2027",
      time: "07:00 PM",
      venue: "Royal Palace, Jaipur",
    },
    {
      id: 5,
      name: "Reception",
      date: "21 February 2027",
      time: "07:00 PM",
      venue: "Grand Ballroom",
    },
  ]);

  const [music, setMusic] = useState("");
  const [preview, setPreview] = useState(false);
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const photo = useRef(null);
  const data = template && { details, functions, music, color: template.color, accent: template.accent };

  const chooseMusic = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("audio/") || file.size > 8 * 1024 * 1024) {
      e.target.value = "";
      return setStatus("Choose an audio file under 8 MB.");
    }
    const reader = new FileReader();
    reader.onload = () => { setMusic(reader.result); setLink(""); setStatus("Music added."); };
    reader.readAsDataURL(file);
  };

  const createLink = async () => {
    setBusy(true);
    setStatus("Creating your link…");
    try {
      const res = await fetch("/api/invitations", { method: "POST", body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      const { id } = await res.json();
      setLink(`${window.location.origin}/i/${id}`);
      setStatus("Link created. If you edit the invitation, create a new link.");
    } catch {
      setStatus("Could not create the link. Check that the server is running and try again.");
    }
    setBusy(false);
  };

  const savePhoto = async () => {
    setStatus("Preparing photo…");
    try {
      const a = document.createElement("a");
      a.href = await toPng(photo.current, { pixelRatio: 2 });
      a.download = "wedding-invitation.png";
      a.click();
      setStatus("Photo saved.");
    } catch {
      setStatus("Could not create the photo. Try again.");
    }
  };

  useEffect(() => {
    try { localStorage.setItem("vv-draft", JSON.stringify({ details, functions })); } catch { /* storage unavailable */ }
  }, [details, functions]);

  const handleChange = (event) => {
    setDetails({
      ...details,
      [event.target.name]: event.target.value,
    });
  };

  const handleFunctionChange = (id, field, value) => {
    setFunctions((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );
  };


  const addFunction = () => {
    const newFunction = {
      id: Date.now(),
      name: "New Function",
      date: "",
      time: "",
      venue: "",
    };

    setFunctions((previous) => [...previous, newFunction]);
  };

  const removeFunction = (id) => {
    setFunctions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };


  if (!template) {
    return (
      <div className="editor-not-found">
        <h2>Template not found</h2>
        <Link to="/templates">Explore Templates</Link>
      </div>
    );
  }

  return (
    <div className="editor-page">
      <header className="editor-header">
        <Link to="/templates" className="editor-back">
          <ArrowLeft size={18} />
          Back to Templates
        </Link>

        <div className="editor-logo">
          <Heart size={22} />
          Vivah<span>Verse</span>
        </div>

        <button className="editor-preview-btn" onClick={() => setPreview(true)}>
          <Eye size={16} />
          Live Preview
        </button>
      </header>

      <div className="editor-layout">
        <section className="editor-form">
          <span className="editor-eyebrow">
            PERSONALIZE YOUR INVITATION
          </span>

          <h1>Tell your love story</h1>
          <p>Enter your wedding details below.</p>

          <div className="form-group">
            <label>Bride's Name</label>
            <input
              name="bride"
              value={details.bride}
              onChange={handleChange}
              placeholder="Enter bride's name"
            />
          </div>

          <div className="form-group">
            <label>Groom's Name</label>
            <input
              name="groom"
              value={details.groom}
              onChange={handleChange}
              placeholder="Enter groom's name"
            />
          </div>

          <div className="form-group">
            <label>Wedding Date</label>
            <input
              name="date"
              value={details.date}
              onChange={handleChange}
              placeholder="Enter wedding date"
            />
          </div>

          <div className="form-group">
            <label>Wedding Venue</label>
            <input
              name="venue"
              value={details.venue}
              onChange={handleChange}
              placeholder="Enter wedding venue"
            />
          </div>

          <div className="form-group">
            <label>Invitation Message</label>
            <textarea
              name="message"
              value={details.message}
              onChange={handleChange}
              rows="4"
              placeholder="Write your invitation message"
            />
          </div>

          <p className="editor-note">
            Your changes will appear instantly in the preview.
          </p>

          <div className="share-panel">
            <label htmlFor="music">Background music (MP3, up to 8 MB)</label>
            <input id="music" type="file" accept="audio/*" onChange={chooseMusic} />
            <button type="button" onClick={createLink} disabled={busy}>Create share link</button>
            <button type="button" onClick={savePhoto}>Save as photo</button>
            <p role="status">{status}</p>
            {link && (
              <>
                <input readOnly value={link} aria-label="Invitation link" onFocus={(e) => e.target.select()} />
                <a href={"https://wa.me/?text=" + encodeURIComponent("You are invited! " + link)} target="_blank" rel="noreferrer">Share on WhatsApp</a>
              </>
            )}
          </div>

          {/* WEDDING FUNCTIONS */}

          <div className="functions-section">
            <h2>Wedding Functions</h2>
            <p>Manage your wedding celebrations.</p>

            <button
              type="button"
              className="add-function-btn"
              onClick={addFunction}
            >
              + Add Wedding Function
            </button>

            {functions.map((item) => (
              <div className="function-card" key={item.id}>
                <div className="function-card-heading">
                  <input
                    className="function-name-input"
                    type="text"
                    value={item.name}
                    onChange={(e) =>
                      handleFunctionChange(item.id, "name", e.target.value)
                    }
                  />

                  <button
                    type="button"
                    className="remove-function-btn"
                    onClick={() => removeFunction(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <label>Date</label>
                <input
                  type="text"
                  value={item.date}
                  onChange={(e) =>
                    handleFunctionChange(
                      item.id,
                      "date",
                      e.target.value
                    )
                  }
                />

                <label>Time</label>
                <input
                  type="text"
                  value={item.time}
                  onChange={(e) =>
                    handleFunctionChange(
                      item.id,
                      "time",
                      e.target.value
                    )
                  }
                />

                <label>Venue</label>
                <input
                  type="text"
                  value={item.venue}
                  onChange={(e) =>
                    handleFunctionChange(
                      item.id,
                      "venue",
                      e.target.value
                    )
                  }
                />
              </div>
            ))}
          </div>
        </section>

        {/* LIVE INVITATION PREVIEW */}

        <section className="editor-preview">
          <div className="preview-heading">
            <div>
              <span>LIVE PREVIEW</span>
              <h2>{template.name}</h2>
            </div>

            <span className="preview-status">
              ● Editing
            </span>
          </div>

          <div
            className={`live-invitation ${template.style}`}
            style={{
              background: template.color,
              color: template.accent,
            }}
          >
            <div className="live-invitation-border">
              <span className="live-flower">✿</span>

              <small>TOGETHER WITH THEIR FAMILIES</small>

              <div className="live-divider">❀</div>

              <h3>
                Wedding
                <br />
                Celebration
              </h3>

              <p className="live-message">
                {details.message}
              </p>

              <h2>
                {details.bride}
                <span> & </span>
                {details.groom}
              </h2>

              <div className="live-divider">❀</div>

              <h4>{details.date}</h4>

              <p className="live-venue">
                {details.venue}
              </p>

              <span className="live-flower bottom">
                ✿
              </span>
            </div>
          </div>

          {/* FUNCTION SUMMARY */}

          <div className="preview-functions">
            <h2>Wedding Celebrations</h2>

            {functions.map((item) => (
              <div
                className="preview-function-item"
                key={item.id}
              >
                <h3>{item.name}</h3>
                <p>{item.date} · {item.time}</p>
                <p>{item.venue}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="photo-stage" aria-hidden="true"><Sheet d={data} innerRef={photo} /></div>
      {preview && <InvitationView d={data} onClose={() => setPreview(false)} />}
    </div>
  );
}

export default CreateInvitation;
