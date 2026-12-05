import json, sys, time, urllib.request, urllib.error
URL="https://uskllwpcwgnmkpozkwxw.supabase.co"; KEY="sb_publishable_dIRKR4znrGXCRoCuvIMzOg_ldPPllWF"
ORIGIN="https://xsatorilabs.net"
def call(method, path, body=None, token=None, headers=None, raw=False):
    h={"apikey":KEY,"Content-Type":"application/json","Origin":ORIGIN}
    if token: h["Authorization"]="Bearer "+token
    h.update(headers or {})
    data=body if isinstance(body,(bytes,type(None))) else json.dumps(body).encode()
    req=urllib.request.Request(URL+path,data=data,method=method,headers=h)
    try:
        r=urllib.request.urlopen(req,timeout=30); b=r.read(); return r.status, (b if raw else (json.loads(b) if b else None)), dict(r.headers)
    except urllib.error.HTTPError as e:
        b=e.read(); 
        try: b=json.loads(b)
        except Exception: pass
        return e.code, b, dict(e.headers)
results=[]
def check(name, cond, info=""):
    results.append((name, bool(cond))); print(("PASS" if cond else "FAIL"), name, "" if cond else info)
def login(email,pw):
    s,b,_=call("POST","/auth/v1/token?grant_type=password",{"email":email,"password":pw}); return b.get("access_token")

# 1 public form (anon)
lead={"full_name":"E2E Investor","email":"E2E-Investor@example.test","country":"US","investor_type":"Venture fund",
      "accredited":"Accredited investor","areas":["capital_investment"],"ventures":["rydehop"],"consent":True,"elapsed_ms":20000,
      "utm":{"utm_source":"e2e","utm_campaign":"launch-test"},"hp":""}
s,b,_=call("POST","/rest/v1/rpc/submit_investor_lead",{"p":lead}); check("public form accepted", s==200 and b=="ok", (s,b))
s,b,_=call("POST","/rest/v1/rpc/submit_investor_lead",{"p":dict(lead,hp="bot")}); check("honeypot silently dropped", s==200 and b=="ok")
s,b,_=call("GET","/rest/v1/investors?select=*"); check("anon cannot read investors", s in (401,403) or b==[], (s,b))
s,b,_=call("POST","/rest/v1/rpc/public_ventures",{}); check("public venture list", s==200 and [v["slug"] for v in b]==["xsatori","rydehop","pulcie","buildmyboo","hookahroyale"], b)

adm=login("e2e-admin@example.test","E2e-Test-Admin-71!"); inv=login("e2e-investor@example.test","E2e-Test-Inv-72!")
check("test sign-ins", adm and inv)

# 2 admin uploads a general + restricted doc
s,b,_=call("POST","/rest/v1/documents",[{"venture":"rydehop","title":"E2E summary","category":"executive_summary","tier":"general"},
                                         {"venture":"rydehop","title":"E2E projections","category":"financial_projections","tier":"restricted"}],
           token=adm, headers={"Prefer":"return=representation"})
check("admin creates documents", s==201, (s,b)); docs={d["tier"]:d["id"] for d in b}
payload=b"%PDF-1.4 e2e test file " + b"x"*5000
for tier,did in docs.items():
    path=f"rydehop/{did}/v1-test.pdf"
    s,b,_=call("POST",f"/storage/v1/object/investor-materials/{path}",payload,token=adm,headers={"Content-Type":"application/pdf"})
    check(f"admin uploads {tier} file", s==200, (s,b))
    s,b,_=call("POST","/rest/v1/rpc/admin_add_version",{"p_document":did,"p_path":path,"p_file_name":"test.pdf","p_content_type":"application/pdf","p_size":len(payload),"p_notes":"e2e"},token=adm)
    check(f"admin records {tier} version", s==200 and b==1, (s,b))

# 3 investor portal
s,b,_=call("POST","/rest/v1/rpc/get_my_investor_materials",{},token=inv)
states={d["title"]:d["state"] for d in b} if s==200 else b
check("portal: general available, restricted needs approval", states=={"E2E summary":"available","E2E projections":"needs_approval"}, states)
s,b,_=call("GET","/rest/v1/investors?select=id",token=inv); check("investor cannot read CRM", s==200 and b==[], (s,b))
s,b,_=call("POST","/storage/v1/object/sign/investor-materials/rydehop/"+docs["general"]+"/v1-test.pdf",{"expiresIn":60},token=inv)
check("investor cannot bypass to storage directly", s>=400, (s,b))
s,b,_=call("POST","/rest/v1/rpc/submit_investor_lead",{"p":dict(lead,full_name="Overwritten",company="Evil")})
s2,b2,_=call("GET","/rest/v1/investors?select=full_name,company&email=eq.e2e-investor@example.test",token=adm)
check("public form cannot overwrite verified investor", s2==200 and b2 and b2[0]["full_name"]=="E2E Investor", b2)

# 4 download via function
def dl(did): return call("POST","/functions/v1/get-document",{"document_id":did},token=inv,raw=True)
s,b,h=dl(docs["general"]); check("download general file", s==200 and b==payload, (s, b[:80] if isinstance(b,bytes) else b))
check("CORS allows xsatorilabs.net", h.get("Access-Control-Allow-Origin")==ORIGIN or h.get("access-control-allow-origin")==ORIGIN, h)
s,b,_=dl(docs["restricted"]); check("restricted blocked before approval", s==403, (s,b))

# 5 approve, download, revoke
s,b,_=call("GET","/rest/v1/investors?select=id&email=eq.e2e-investor@example.test",token=adm); iid=b[0]["id"]
s,b,_=call("POST","/rest/v1/access_grants",{"investor_id":iid,"venture":"rydehop","level":"restricted","reason":"e2e approval"},token=adm,headers={"Prefer":"return=representation"})
check("admin approves restricted access", s==201 and b[0]["granted_by_email"]=="e2e-admin@example.test", (s,b)); gid=b[0]["id"]
s,b,_=dl(docs["restricted"]); check("restricted downloads after approval", s==200 and b==payload, s)
s,b,_=call("PATCH",f"/rest/v1/access_grants?id=eq.{gid}",{"revoked_at":"now()"},token=adm)
check("revoke without reason refused", s>=400, (s,b))
s,b,_=call("PATCH",f"/rest/v1/access_grants?id=eq.{gid}",{"revoked_at":"2026-01-01","revoke_reason":"e2e revoke"},token=adm,headers={"Prefer":"return=representation"})
check("admin revokes with reason", s==200 and b[0]["revoked_by_email"]=="e2e-admin@example.test", (s,b))
s,b,_=dl(docs["restricted"]); check("restricted blocked after revoke", s==403, s)

# 6 tracking + pipeline + audit
time.sleep(3)
s,b,_=call("GET","/rest/v1/investor_pipeline?select=lead_source,campaign,email_verified,download_requests,downloads_completed&email=eq.e2e-investor@example.test",token=adm)
p=b[0] if s==200 and b else b
check("pipeline tracks source/campaign/downloads", isinstance(p,dict) and p["lead_source"]=="e2e" and p["campaign"]=="launch-test" and p["email_verified"] and p["download_requests"]==2 and p["downloads_completed"]==2, p)
s,b,_=call("GET","/rest/v1/document_events?select=event&order=id",token=adm)
check("events: requested, served, denied", s==200 and {"requested","served","denied"}<= {e["event"] for e in b}, b)
s,b,_=call("GET","/rest/v1/audit_log?select=action,table_name&table_name=eq.access_grants",token=adm)
check("audit log has grant + revoke", s==200 and [x["action"] for x in b]==["insert","update"], b)
s,b,_=call("DELETE",f"/rest/v1/audit_log?id=gt.0",token=adm); check("audit log cannot be deleted", s>=400, (s,b))

# 7 CSV import + export view
rows=[{"full_name":"E2E Prospect","company":"E2E Capital","email":"e2e-prospect@example.test","investor_type":"Family office","ventures":"Xsatori; RydeHop","focus_industries":"fintech; sports","next_follow_up":"2027-01-15"}]
s,b,_=call("POST","/rest/v1/rpc/admin_import_investors",{"p_rows":rows,"p_source":"e2e-import"},token=adm)
check("CSV import creates outbound prospect", s==200 and b["created"]==1, (s,b))
s,b,_=call("POST","/rest/v1/rpc/admin_import_investors",{"p_rows":rows,"p_source":"e2e-import"},token=inv)
check("investor cannot import", s>=400, (s,b))

# cleanup files
for tier,did in docs.items():
    call("DELETE",f"/storage/v1/object/investor-materials/rydehop/{did}/v1-test.pdf",token=adm)
print(f"\n{sum(ok for _,ok in results)}/{len(results)} passed")
