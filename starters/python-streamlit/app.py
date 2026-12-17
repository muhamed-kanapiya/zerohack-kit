"""ZeroHack Kit: Streamlit AI app starter.

    pip install -r requirements.txt
    streamlit run app.py
"""
import streamlit as st

from ai import ask_detailed

# ---- make it yours ----
PROJECT = {
    "name": "My Hackathon Project",
    "pitch": "One sentence: what it does and for whom.",
    "icon": "⚡",
    "system": "You are a helpful assistant inside a hackathon project. Answer clearly and briefly.",
    "examples": ["Give me a hackathon idea about clean cities", "What is an MVP?"],
}
# ------------------------

st.set_page_config(page_title=PROJECT["name"], page_icon=PROJECT["icon"], layout="centered")
st.title(PROJECT["name"])
st.caption(PROJECT["pitch"])

if "messages" not in st.session_state:
    st.session_state.messages = []

with st.sidebar:
    st.subheader("Try")
    for ex in PROJECT["examples"]:
        if st.button(ex, width="stretch"):
            st.session_state.pending = ex
    if st.button("Clear chat", type="secondary"):
        st.session_state.messages = []
        st.rerun()
    st.markdown("Built with [ZeroHack Kit](https://github.com/muhamed-kanapiya/zerohack-kit)")

for m in st.session_state.messages:
    with st.chat_message(m["role"]):
        st.markdown(m["content"])
        if m.get("meta"):
            st.caption(m["meta"])

prompt = st.chat_input("Ask something…") or st.session_state.pop("pending", None)

if prompt:
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    history = [{"role": m["role"], "content": m["content"]} for m in st.session_state.messages[-6:]]
    with st.chat_message("assistant"):
        with st.spinner("Thinking…"):
            r = ask_detailed([{"role": "system", "content": PROJECT["system"]}, *history], cache=False)
        st.markdown(r["text"])
        meta = f"{r['provider']}" + (" · demo mode" if r["demo"] else "")
        st.caption(meta)
    st.session_state.messages.append({"role": "assistant", "content": r["text"], "meta": meta})
